from playwright.sync_api import sync_playwright
import sys,os
W,H=int(os.environ.get("VW",412)),int(os.environ.get("VH",860));out=os.environ.get("OUT","/tmp/look.png")
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":W,"height":H},device_scale_factor=2)
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(1500)
    pg.wait_for_timeout(1800)
    pg.evaluate("document.querySelector('#questOv').classList.remove('show')")
    pg.click("#playAi");pg.wait_for_timeout(200);pg.click("#prepGo");pg.wait_for_timeout(300);pg.click("#rollBtn")
    for i in range(30):
        pg.wait_for_timeout(400)
        if "Stuknij" in pg.inner_text("#msg") or "Pud" in pg.inner_text("#msg"):break
    pg.wait_for_timeout(500);pg.screenshot(path=out);b.close()
