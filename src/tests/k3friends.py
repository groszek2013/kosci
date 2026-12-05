from playwright.sync_api import sync_playwright
import json
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/home/claude/tests/fbmock3.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
DB={".info":{"connected":True},"nicks":{"groszek":"u1","kola":"u2"},"users":{"u1":{"nick":"Groszek","key":"groszek"},"u2":{"nick":"Kola","key":"kola"}}}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    ctx=b.new_context(viewport={"width":412,"height":750},device_scale_factor=2);errs=[];pages=[]
    for uid in ("u1","u2"):
        pg=ctx.new_page();pg.on("pageerror",lambda e,u=uid:errs.append(u+":"+str(e)))
        pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
        pg.add_init_script(f"sessionStorage.setItem('__uid','{uid}');"+(f"localStorage.setItem('__mockdb',{json.dumps(json.dumps(DB))});" if uid=="u1" else ""));pages.append(pg)
    A,B=pages
    for pg in (A,B):pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(1200);pg.click("#loginBtn");pg.wait_for_timeout(700)
    A.click("#friendsBtn");A.fill("#frNick","nieistnieje");A.click("#frAdd");A.wait_for_timeout(300);print("1 zły nick:",A.inner_text("#frMsg"))
    A.fill("#frNick","Kola");A.click("#frAdd");A.wait_for_timeout(500);print("2 wysłano:",A.inner_text("#frMsg")[:60])
    B.wait_for_timeout(800);print("3 badge u Koli:",B.inner_text("#frBadge"),"visible",B.is_visible("#frBadge"))
    B.click("#friendsBtn");B.wait_for_timeout(300);B.click("#frReq [data-acc]");B.wait_for_timeout(800)
    print("4 lista Koli:",B.inner_text("#frList").replace("\n"," | ")[:80])
    A.wait_for_timeout(800);print("5 lista Groszka:",A.inner_text("#frList").replace("\n"," | ")[:80]);A.screenshot(path="/tmp/fr_list.png")
    B.click("#closeFriends")
    A.click("#frList [data-inv]");A.wait_for_timeout(300);print("6 tytuł tworzenia:",A.inner_text("#rmCreateT"));A.fill("#rmStake","0");A.click("#rmCreateGo");A.wait_for_timeout(1000)
    B.wait_for_timeout(1000);print("7 pasek zaproszenia u Koli:",B.is_visible("#inviteBar"),B.inner_text("#inviteBar").replace("\n"," ")[:80]);B.screenshot(path="/tmp/fr_inv.png")
    B.click("#invJoin");B.wait_for_timeout(3000)
    print("8 gra ruszyła: A",A.inner_text("#msg"),"| B",B.inner_text("#msg"))
    print("errs",errs);b.close()
