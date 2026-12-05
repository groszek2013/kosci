from playwright.sync_api import sync_playwright
import os,re,json
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/home/claude/tests/fbmock3.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
PLW0=re.compile(r"[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]|\b(Graj|Gracz|Zapisz|Rzuć|Wygraj|Partie|partii|Karczmarz|karczmarz|Zamknij|Wróć|Dalej|Konto|Znajomi|Zaloguj|Pudło|Tura|pkt|Sklep|Plansze|Wzory|Zakład|Pomiń|Gotowe|Dodaj)\b")
SCAN="""()=>{const out=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const t=n.nodeValue.trim();if(!t)continue;const e=n.parentElement;if(!e||e.closest('script,style'))continue;const r=e.getBoundingClientRect(),cs=getComputedStyle(e);if(r.width&&r.height&&cs.visibility!=='hidden'&&e.offsetParent!==null)out.push(t)}
document.querySelectorAll('[aria-label],[placeholder],[title]').forEach(e=>{['aria-label','placeholder','title'].forEach(a=>{const v=e.getAttribute(a);if(v)out.push('@'+v)})});return out}"""
PW=set(json.load(open("/home/claude/tests/plwords.json")))
class _P:
    def search(self,t):
        return PLW0.search(t) or any(w in PW for w in re.findall(r"[a-ząćęłńóśźż]{3,}",t.lower()))
PLW=_P()
bad=set()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":390,"height":844});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)));pg.on("console",lambda m:m.type=="error" and errs.append(m.text[:200]))
    def site(r):
        u=r.request.url.split("kosci.test/")[1].split("?")[0]
        f={"index.html":"/home/claude/kosci3d.html","en.html":"/home/claude/en.html"}.get(u,"/home/claude/kosci/"+u)
        if os.path.exists(f): return r.fulfill(path=f)
        r.fulfill(status=404,body="")
    pg.route("https://kosci.test/**",site);pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("try{localStorage.setItem('lang','en')}catch(e){}")
    pg.goto("https://kosci.test/index.html");pg.wait_for_timeout(10000)
    print("url",pg.url)
    def scan(tag):
        for t in pg.evaluate(SCAN):
            if PLW.search(t): bad.add((tag,t[:120]))
    pg.evaluate("document.querySelector('#questOv').classList.add('show')");pg.wait_for_timeout(500);pg.screenshot(path="/tmp/en_quest.png");scan('quest')
    pg.evaluate("document.querySelector('#questOv').classList.remove('show')");pg.wait_for_timeout(500)
    pg.screenshot(path="/tmp/en_vil.png");scan('village')
    for k in ['karczma','poczta','kronika','chata','bazar']:
        pg.evaluate(f"openBuilding('{k}')");pg.wait_for_timeout(700);pg.screenshot(path=f"/tmp/en_{k}.png");scan(k)
        pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'))");pg.wait_for_timeout(300)
    for o in ['settings','achOv','statOv','rankOv','friendsOv','menu']:
        pg.evaluate(f"document.querySelector('#{o}').classList.add('show')");pg.wait_for_timeout(500);pg.screenshot(path=f"/tmp/en_{o}.png");scan(o)
        pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'))");pg.wait_for_timeout(200)
    print("errs",errs)
    b.close()
for t in sorted(bad): print(t)
