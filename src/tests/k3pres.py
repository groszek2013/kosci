from playwright.sync_api import sync_playwright
import json,time
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/home/claude/tests/fbmock3.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
DB={".info":{"connected":True},"nicks":{"groszek":"u1","kola":"u2"},"users":{"u1":{"nick":"Groszek","key":"groszek"},"u2":{"nick":"Koleżanka","key":"kola"}}}
def mutate(pg,js):pg.evaluate("()=>{const d=JSON.parse(localStorage.getItem('__mockdb'));"+js+";localStorage.setItem('__mockdb',JSON.stringify(d))}")
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    ctx=b.new_context(viewport={"width":412,"height":750});errs=[];pages=[]
    for uid in ("u1","u2"):
        pg=ctx.new_page();pg.on("pageerror",lambda e,u=uid:errs.append(u+":"+str(e)))
        pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
        init=f"sessionStorage.setItem('__uid','{uid}');"+(f"localStorage.setItem('__mockdb',{json.dumps(json.dumps(DB))});" if uid=="u1" else "")
        pg.add_init_script(init);pages.append(pg)
    A,B=pages
    A.goto("file:///home/claude/kosci3d.html");A.wait_for_timeout(1200);A.click("#loginBtn");A.wait_for_timeout(500)
    B.goto("file:///home/claude/kosci3d.html");B.wait_for_timeout(1200);B.click("#loginBtn");B.wait_for_timeout(500)
    A.click("#playRoom");A.click("#rmNew");A.fill("#rmStake","0");A.click("#rmCreateGo");A.wait_for_timeout(800);code=A.inner_text("#rmCodeBig")
    B.click("#playRoom");B.click("#rmJoinBtn");B.fill("#rmCode",code);B.click("#rmJoinGo");B.wait_for_timeout(2500)
    rp=lambda: json.loads(A.evaluate("localStorage.getItem('__mockdb')"))['rooms'][code].get('presence')
    print("1 presence po starcie:",rp())
    # blip: firebase removes B presence (onDisconnect) and connection flips
    mutate(A,f"delete d.rooms['{code}'].presence['1'];d['.info'].connected=false");A.wait_for_timeout(800)
    mutate(A,"d['.info'].connected=true");A.wait_for_timeout(1500)
    print("2 po chwilowej utracie połączenia:",rp())
    A.evaluate("()=>{const o=Date.now.bind(Date);Date.now=()=>o()+70000}");A.wait_for_timeout(1800)
    print("3 po 70 s (koleżanka nadal gra, wysyła sygnał): przycisk walkoweru widoczny?",A.is_visible("#claimBtn"))
    # B truly leaves: page closed, presence removed, no heartbeats
    B.close();mutate(A,f"delete d.rooms['{code}'].presence['1']");A.wait_for_timeout(800)
    A.evaluate("()=>{const o=Date.now;Date.now=()=>o()+70000}");A.wait_for_timeout(1800)
    print("4 koleżanka naprawdę wyszła, po 70 s: przycisk widoczny?",A.is_visible("#claimBtn"),"|",A.inner_text("#claimBtn") if A.is_visible("#claimBtn") else "")
    print("errs",errs);b.close()
