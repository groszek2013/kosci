from playwright.sync_api import sync_playwright
import json
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/tmp/fbmock2.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    db=json.dumps({"nicks":{"groszek":"u1"},"users":{"u1":{"nick":"Groszek","key":"groszek"}}})
    # device 1 ("Opera") with 454, push manually
    pg=b.new_page(viewport={"width":412,"height":750});pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("if(!sessionStorage.getItem('i')){sessionStorage.setItem('i',1);localStorage.clear();localStorage.setItem('kosci-save',JSON.stringify({gr:454,stats:{games:5}}));localStorage.setItem('__mockdb',"+json.dumps(db)+")}")
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(1200);pg.click("#loginBtn");pg.wait_for_timeout(800)
    pg.click("#setBtnStart");pg.wait_for_timeout(300);pg.click("#acct2 button:has-text('Zapisz postęp na koncie')");pg.wait_for_timeout(400)
    print("push:",pg.inner_text("#cloudInfo"));dbs=pg.evaluate("localStorage.getItem('__mockdb')");pg.screenshot(path="/tmp/cloudset.png");pg.close()
    # device 2 ("app") with 200 non-fresh, pull manually
    pg=b.new_page(viewport={"width":412,"height":750});pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("if(!sessionStorage.getItem('i')){sessionStorage.setItem('i',1);localStorage.clear();localStorage.setItem('kosci-save',JSON.stringify({gr:200,stats:{games:1},owner:'u1',t:9999999999999}));localStorage.setItem('__mockdb',"+json.dumps(dbs)+")}")
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(1200);pg.click("#loginBtn");pg.wait_for_timeout(1500)
    print("app auto:",pg.inner_text("#wallet"))
    pg.click("#setBtnStart");pg.wait_for_timeout(300);pg.click("#acct2 button:has-text('Wczytaj postęp z konta')");pg.wait_for_timeout(500)
    print("pull:",pg.inner_text("#cloudInfo"));pg.click("#closeSettings");print("wallet after pull:",pg.inner_text("#wallet"));b.close()
