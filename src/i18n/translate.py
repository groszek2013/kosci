#!/usr/bin/env python3
"""Buduje en.html z kosci3d.html: tłumaczy literały JS (przez acorn) i tekst HTML wg en_dict.D."""
import json, re, subprocess, sys, html as H
import os
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0, HERE)
from en_dict import D

SRC = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/kosci3d.html'
DST = sys.argv[2] if len(sys.argv) > 2 else '/home/claude/en.html'
src = open(SRC, encoding='utf-8').read()
miss = set()
ATTR = re.compile(r'((?:aria-label|placeholder|title|alt)=")([^"$]*)(")')

def tr_plain(s):
    """Cały fragment (z zachowaniem białych znaków na brzegach)."""
    t = s.strip()
    if not t:
        return s
    key = H.unescape(t)
    if key in D:
        a = s[:len(s) - len(s.lstrip())]
        b = s[len(s.rstrip()):]
        return a + D[key] + b
    if re.search('[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]', key):
        miss.add(key)
    return s

def tr_attrs(tag):
    return ATTR.sub(lambda m: m.group(1) + (D.get(m.group(2).strip(), m.group(2))) + m.group(3), tag)

def tr_value(v):
    if not v:
        return v
    if '<' not in v and '>' not in v:
        return tr_plain(v)
    out = []
    i = 0
    # początek w środku znacznika: "...>tekst"
    lt, gt = v.find('<'), v.find('>')
    if gt != -1 and (lt == -1 or gt < lt):
        out.append(tr_attrs(v[:gt + 1]))
        i = gt + 1
    for m in re.finditer(r'<[^>]*>|<[^>]*$', v[i:]):
        pass
    pos = i
    for m in re.finditer(r'<[^>]*(?:>|$)', v[i:]):
        s, e = m.start() + i, m.end() + i
        out.append(tr_plain(v[pos:s]))
        out.append(tr_attrs(v[s:e]))
        pos = e
    out.append(tr_plain(v[pos:]))
    return ''.join(out)

# --- JS: pozycje literałów przez acorn ---
NODE = r'''
const acorn=require('/opt/npm-tools/node_modules/acorn'),walk=require('/opt/npm-tools/node_modules/acorn-walk');
const code=require('fs').readFileSync(0,'utf8');const out=[];
walk.full(acorn.parse(code,{ecmaVersion:2022}),n=>{
 if(n.type==='Literal'&&typeof n.value==='string')out.push([n.start,n.end,'s',n.value,code[n.start]]);
 else if(n.type==='TemplateElement')out.push([n.start,n.end,'t',n.value.cooked,'`']);});
process.stdout.write(JSON.stringify(out));
'''
def esc_s(v, q):
    return q + v.replace('\\', '\\\\').replace(q, '\\' + q).replace('\n', '\\n').replace('\r', '\\r') + q
def esc_t(v):
    return v.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')

def tr_js(code):
    r = subprocess.run(['node', '-e', NODE], input=code.encode(), capture_output=True)
    if r.returncode:
        sys.exit('acorn: ' + r.stderr.decode()[:500])
    nodes = json.loads(r.stdout)
    # acorn liczy pozycje w jednostkach UTF-16, Python w znakach: emoji (poza BMP) przesuwały wszystko o 1
    m16 = []
    for i, ch in enumerate(code):
        m16.append(i)
        if ord(ch) > 0xFFFF:
            m16.append(i)
    m16.append(len(code))
    for n in nodes:
        n[0], n[1] = m16[n[0]], m16[n[1]]
    nodes.sort(key=lambda n: n[0], reverse=True)
    for s, e, k, val, q in nodes:
        if val is None:
            continue
        nv = tr_value(val)
        if nv == val:
            continue
        code = code[:s] + (esc_s(nv, q) if k == 's' else esc_t(nv)) + code[e:]
    return code

# --- podział na skrypty / style / markup ---
parts = re.split(r'(<script(?![^>]*\bsrc=)[^>]*>[\s\S]*?</script>|<style[^>]*>[\s\S]*?</style>)', src)
res = []
for p in parts:
    if p.startswith('<script'):
        m = re.match(r'(<script[^>]*>)([\s\S]*?)(</script>)', p)
        body = m.group(2)
        res.append(m.group(1) + (tr_js(body) if body.strip() else body) + m.group(3))
    elif p.startswith('<style'):
        res.append(p)
    else:
        res.append(tr_value(p))
out = ''.join(res).replace('<html lang="pl">', '<html lang="en">', 1)
open(DST, 'w', encoding='utf-8').write(out)
json.dump(sorted(miss), open(os.path.join(HERE,'missing.json'), 'w'), ensure_ascii=False, indent=0)
print('ok', len(out), 'missing', len(miss))
