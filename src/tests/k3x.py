from playwright.sync_api import sync_playwright
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":412,"height":750},device_scale_factor=2);errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(1500)
    pg.click("#achBtn");pg.wait_for_timeout(300);pg.evaluate("document.querySelector('#achOv .sheet').scrollTop=2500");pg.wait_for_timeout(300)
    pg.screenshot(path="/tmp/x1.png");pg.click("#achOv .xclose");pg.wait_for_timeout(200);print("ach closed:",not pg.is_visible("#achOv"))
    pg.click("#shopBtn");pg.wait_for_timeout(300);pg.evaluate("document.querySelector('#shop .sheet').scrollTop=1500");pg.wait_for_timeout(200);pg.click("#shop .xclose");print("shop closed:",not pg.is_visible("#shop"))
    pg.click("#statBtn");pg.wait_for_timeout(200);pg.click("#statOv .xclose");print("stat closed:",not pg.is_visible("#statOv"))
    pg.click("#setBtnStart");pg.wait_for_timeout(200);pg.click("#settings .xclose");print("settings closed:",not pg.is_visible("#settings"))
    pg.click("#playAi");pg.wait_for_timeout(200);pg.click("#prep .xclose");pg.wait_for_timeout(200);print("prep closed→start:",not pg.is_visible("#prep"),pg.is_visible("#start"))
    print("errs",errs);b.close()
