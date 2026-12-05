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
    pg.click("#playAi");pg.wait_for_timeout(200);pg.click("#prepGo");pg.wait_for_timeout(600)
    pg.click("#shoutBtn");pg.wait_for_timeout(200);pg.click("#shoutList .stabs button[data-c='2']");pg.wait_for_timeout(200)
    pg.screenshot(path="/tmp/sh3.png",clip={"x":0,"y":100,"width":412,"height":330})
    print("cat2 first:",pg.inner_text("#shoutList .sgrid button"))
    pg.click("#shoutList .sgrid button");pg.wait_for_timeout(200);print("bub0:",pg.inner_text("#bub0"),"| list hidden:",pg.is_hidden("#shoutList"))
    pg.click("#shoutBtn");pg.wait_for_timeout(200);print("remembered cat:",pg.get_attribute("#shoutList .stabs button[aria-pressed=true]","data-c"),"errs",errs);b.close()
