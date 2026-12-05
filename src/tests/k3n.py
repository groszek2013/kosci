from playwright.sync_api import sync_playwright
import os,json
W,H=int(os.environ.get("VW",390)),int(os.environ.get("VH",844));P=os.environ.get("P","v")
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/home/claude/tests/fbmock3.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":W,"height":H});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)));pg.on("console",lambda m:m.type=="error" and errs.append(m.text[:300]))
    def site(r):
        u=r.request.url.split("kosci.test/")[1].split("?")[0]
        f={"index.html":"/home/claude/kosci3d.html"}.get(u,"/home/claude/kosci/"+u)
        import os
        if os.path.exists(f): return r.fulfill(path=f)
        r.fulfill(status=404,body="")
    pg.route("https://kosci.test/**",site)
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    hr=os.environ.get("HR")
    if hr: pg.add_init_script(f"const _D=Date;Date.prototype.getHours=function(){{return {hr}}};")
    pg.goto("https://kosci.test/index.html?tod=night");pg.wait_for_timeout(12000);pg.evaluate("document.querySelector('#questOv').classList.remove('show')");pg.wait_for_timeout(800)
    pg.screenshot(path=f"/tmp/vil_{P}.png")
    if os.environ.get("TAP"):
        pg.click("#vLabels .vl >> nth=0");pg.wait_for_timeout(900);pg.screenshot(path=f"/tmp/vil_{P}_k.png")
    print("errs",errs);b.close()
