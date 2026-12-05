from playwright.sync_api import sync_playwright
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/tmp/fbmock.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    for nofb in (False,True):
        pg=b.new_page(viewport={"width":412,"height":750},device_scale_factor=2);errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
        pg.route("**/cdnjs.cloudflare.com/**",(lambda r:r.abort() if "firebase" in r.request.url else libroute(r)) if nofb else libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
        pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(2500)
        print("nofb" if nofb else "fb","ai:",pg.is_enabled("#playAi"),"local:",pg.is_enabled("#playLocal"),"quick:",pg.is_enabled("#playQuick"),"|",pg.inner_text("#playQuick small"),"|",pg.inner_text("#acct")[:70].replace("\n"," "))
        if not nofb: pg.screenshot(path="/tmp/guest.png")
        pg.click("#playLocal");pg.fill("#n1","Ala");pg.fill("#n2","Ola");pg.click("#localForm button[type=submit]");pg.wait_for_timeout(300)
        print("  hud:",pg.inner_text("#c0 h3"),pg.inner_text("#c1 h3"),"errs",errs);pg.close()
    b.close()
