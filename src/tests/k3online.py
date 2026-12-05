from playwright.sync_api import sync_playwright
import json,time
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/home/claude/tests/fbmock3.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
DB={"nicks":{"groszek":"u1","kumpel":"u2"},"users":{"u1":{"nick":"Groszek","key":"groszek"},"u2":{"nick":"Kumpel","key":"kumpel"}}}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    ctx=b.new_context(viewport={"width":412,"height":750})
    pages=[];errs=[]
    for uid,gr in (("u1",500),("u2",300)):
        pg=ctx.new_page();pg.on("pageerror",lambda e,u=uid:errs.append(u+":"+str(e)))
        pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
        init=f"localStorage.setItem('lang','pl');sessionStorage.setItem('__uid','{uid}');"
        if uid=="u1": init+=f"localStorage.setItem('__mockdb',{json.dumps(json.dumps(DB))});"
        init+=f"if(!sessionStorage.getItem('sv')){{sessionStorage.setItem('sv',1);localStorage.setItem('kosci-save-{uid}',JSON.stringify({{gr:{gr}}}))}}"
        pg.add_init_script(init)
        pages.append(pg)
    # separate local saves per tab: patch localStorage key via init (game uses 'kosci-save') -> both tabs share; acceptable: we check pot via room only
    A,B=pages
    A.goto("file:///home/claude/kosci3d.html");A.wait_for_timeout(1200);A.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'));document.querySelector('#loginBtn').click()");A.wait_for_timeout(600)
    B.goto("file:///home/claude/kosci3d.html");B.wait_for_timeout(1200);B.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'));document.querySelector('#loginBtn').click()");B.wait_for_timeout(600)
    print("A acct:",A.inner_text("#acct")[:40],"| room btn enabled:",A.is_enabled("#playRoom"))
    A.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'));openBuilding('poczta')");A.wait_for_timeout(300);A.click("#playRoom");A.wait_for_timeout(200);A.click("#rmNew");A.fill("#rmStake","0");A.select_option("#rmTarget","1500");A.click("#rmCreateGo");A.wait_for_timeout(800)
    code=A.inner_text("#rmCodeBig");print("code:",code,"|",A.inner_text("#rmInfo"));A.screenshot(path="/tmp/on_wait.png")
    B.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'));openBuilding('poczta')");B.wait_for_timeout(300);B.click("#playRoom");B.wait_for_timeout(200);B.click("#rmJoinBtn");B.fill("#rmCode",code);B.click("#rmJoinGo");B.wait_for_timeout(2500)
    print("A msg:",A.inner_text("#msg"),"| B msg:",B.inner_text("#msg"),"| HUD:",A.inner_text("#c0 h3"),A.inner_text("#c1 h3"))
    t0=time.time();mism=0;actions=0;shot=False
    while time.time()-t0<500:
        if A.is_visible("#end") and B.is_visible("#end"):break
        acted=False
        for me,pg in ((0,A),(1,B)):
            st=pg.evaluate("()=>{const s=__kosci.state();return s?{cur:s.cur,phase:s.phase,busy:s.busy,sc:s.scores}:null}")
            if not st or st['cur']!=me or st['busy']:continue
            if st['phase']=='start':pg.click("#rollBtn");acted=True;actions+=1;continue
            if st['phase']=='pick':
                dice=pg.evaluate("__kosci.dice()")
                act=[d for d in dice if not d['kept'] and not d['parked']]
                cand=[d for d in act if d['v'] in (1,5)]
                if not cand:
                    vals=[d['v'] for d in act];trip=[v for v in set(vals) if vals.count(v)>=3]
                    cand=[d for d in act if trip and d['v']==trip[0]] or act
                for d in cand:pg.mouse.click(d['x'],d['y']);pg.wait_for_timeout(120)
                if not shot and me==1:
                    pg.wait_for_timeout(500);A.screenshot(path="/tmp/on_A.png");B.screenshot(path="/tmp/on_B.png");shot=True
                    print("viewer A sees selection:",[d['sel'] for d in A.evaluate("__kosci.dice()")],"active B sel:",[d['sel'] for d in B.evaluate("__kosci.dice()")])
                if pg.is_enabled("#bankBtn"):
                    t=int(pg.inner_text('#t%d'%me));kept=len([d for d in dice if d['kept']])+len(cand)
                    pg.click("#bankBtn" if (t>=300 or kept>=4) else "#rollBtn");actions+=1;acted=True
                else:
                    for d in cand:pg.mouse.click(d['x'],d['y'])
                    print("cannot select",[d['v'] for d in act]);break
        sa=A.evaluate("__kosci.state()&&__kosci.state().scores");sb=B.evaluate("__kosci.state()&&__kosci.state().scores")
        if sa!=sb:mism+=1
        A.wait_for_timeout(400)
    print("final A:",A.inner_text("#endT") if A.is_visible("#end") else "-", "| B:",B.inner_text("#endT") if B.is_visible("#end") else "-")
    print("scores A",A.evaluate("__kosci.state().scores"),"B",B.evaluate("__kosci.state().scores"),"mismatch samples:",mism,"actions",actions,"time",int(time.time()-t0))
    print("room status:",json.loads(A.evaluate("localStorage.getItem('__mockdb')"))['rooms'][code].get('status'))
    ev=json.loads(A.evaluate("localStorage.getItem('__mockdb')"))['rooms'][code]['events']
    kinds={};[kinds.__setitem__(e['a'],kinds.get(e['a'],0)+1) for e in ev.values()]
    print("events:",kinds,"any vals field:",any('vals' in e for e in ev.values()))
    print("fair k A/B:",A.evaluate("ON&&ON.fair.k"),B.evaluate("ON&&ON.fair.k"))
    print("errs",errs);b.close()
