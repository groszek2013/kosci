from playwright.sync_api import sync_playwright
import json
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/tmp/fbmock.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":412,"height":750},device_scale_factor=2);errs=[]
    pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(2500)
    print("ai disabled before login:",pg.is_disabled("#playAi"));pg.screenshot(path="/tmp/a1.png")
    pg.click("#loginBtn");pg.wait_for_timeout(400)
    pg.fill("#nickIn","ab");pg.click("#nickForm button[type=submit]");pg.wait_for_timeout(200);print("short:",pg.inner_text("#nickErr"))
    pg.fill("#nickIn","Zajety");pg.click("#nickForm button[type=submit]");pg.wait_for_timeout(300);print("taken:",pg.inner_text("#nickErr"))
    pg.fill("#nickIn","Groszek");pg.click("#nickForm button[type=submit]");pg.wait_for_timeout(300)
    print("acct:",pg.inner_text("#acct"),"| ai enabled:",pg.is_enabled("#playAi"));pg.screenshot(path="/tmp/a2.png")
    print("db:",json.dumps(pg.evaluate("window.__fbdb")))
    pg.click("#playAi");pg.wait_for_timeout(500);print("hud:",pg.inner_text("#c0 h3"),"|",pg.inner_text("#msg"))
    pg.click("#menuBtn");pg.click("#toStart");pg.wait_for_timeout(300);pg.click("#playLocal");print("n1:",pg.input_value("#n1"))
    pg.fill("#n2","Kumpel");pg.click("#localForm button[type=submit]");pg.wait_for_timeout(400);print("hud local:",pg.inner_text("#c0 h3"),pg.inner_text("#c1 h3"))
    print("errs",errs);b.close()
