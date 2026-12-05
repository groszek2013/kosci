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

    def push(pg,e):
        pg.evaluate("e=>firebase.database().ref('rooms/%s/events').push(Object.assign(e,{ts:Date.now()}))"%code,e)
    A.wait_for_timeout(800)
    # 2) B wysyła rzut poza kolejką z wymyślonym ogniwem
    push(B,{"a":"roll","by":1,"k":0,"r":"00"*32});A.wait_for_timeout(1500)
    print("2 out-of-turn roll -> A state:",A.evaluate("JSON.stringify({ph:__kosci.state().phase,cur:__kosci.state().cur})"),"msg:",A.inner_text("#msg")[:70])
    # 3) A rzuca uczciwie; B próbuje podać fałszywe ziarno zanim odpowie jego klient
    A.click("#rollBtn");A.wait_for_timeout(6000)
    st=A.evaluate("JSON.stringify({ph:__kosci.state().phase,vals:__kosci.dice().map(d=>d.v)})");sb=B.evaluate("JSON.stringify({ph:__kosci.state().phase,vals:__kosci.dice().map(d=>d.v)})")
    print("3 fair roll A:",st,"B:",sb)
    push(B,{"a":"seed","by":1,"k":0,"r":"ab"*32});A.wait_for_timeout(1200)
    print("  forged seed after -> A vals unchanged:",A.evaluate("JSON.stringify(__kosci.dice().map(d=>d.v))"))
    # 4) A gracz: B wysyła bank w turze A z niepunktującą kością
    push(B,{"a":"bank","by":1,"sel":[0]});A.wait_for_timeout(1200)
    print("4 bank by non-current -> scores:",A.evaluate("JSON.stringify(__kosci.state().scores)"))
    # 1) B (nie jego tura) wysyła fałszywy walkower
    push(B,{"a":"walkover","by":1,"winner":1});A.wait_for_timeout(1500)
    print("1 fake walkover -> A end visible:",A.is_visible("#end"))
    print("errs",errs);b.close()
