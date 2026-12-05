from playwright.sync_api import sync_playwright
import os,sys,json
W,H=int(os.environ.get("VW",412)),int(os.environ.get("VH",750))
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    r.abort()
def page(b):
    pg=b.new_page(viewport={"width":W,"height":H},device_scale_factor=2)
    pg.errs=[];pg.on("pageerror",lambda e:pg.errs.append(str(e)));pg.on("console",lambda m:pg.errs.append("console:"+m.text) if m.type=="error" else None)
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    L=os.environ.get("TLANG","pl");pg.add_init_script("try{localStorage.setItem('lang','%s')}catch(e){}"%L);pg.goto("file:///home/claude/"+("en.html" if L=="en" else "kosci3d.html"));pg.wait_for_timeout(2500)
    return pg
if __name__=="__main__":
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
        pg=page(b);pg.screenshot(path="/tmp/k0.png")
        pg.click("#rollBtn")
        for i in range(40):
            pg.wait_for_timeout(1000)
            if "Stuknij" in pg.inner_text("#msg") or "Pud" in pg.inner_text("#msg"): print("settled after",i+1,"s");break
        pg.wait_for_timeout(800);pg.screenshot(path="/tmp/k1.png")
        print(pg.inner_text("#msg"));print(json.dumps(pg.evaluate("__kosci.dice()")));print(pg.errs)
        b.close()
