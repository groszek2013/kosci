from playwright.sync_api import sync_playwright
import os
W,H=int(os.environ.get("VW",360)),int(os.environ.get("VH",640))
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/home/claude/tests/fbmock3.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
from PIL import Image
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":W,"height":H});errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(2000);pg.evaluate("document.querySelector('#questOv').classList.remove('show')")
    lists=pg.evaluate("[__camp.PRO.length,...__camp.DEF.map(d=>d.pre.length),__camp.END.length]")
    names=["__camp.PRO"]+[f"__camp.DEF[{i}].pre" for i in range(7)]+["__camp.END"]
    files=[]
    for n,L in zip(names,lists):
        for j in range(L):
            pg.evaluate(f"()=>{{__camp.show({n},'t',null);__camp.go({j})}}");pg.wait_for_timeout(450)
            f=f"/tmp/pn_{len(files)}.png";pg.locator("#comicPanel").screenshot(path=f);files.append(f)
    pg.evaluate("document.querySelector('#comic').classList.remove('show')");pg.evaluate("__camp.open()");pg.wait_for_timeout(300);pg.evaluate("document.querySelector('#comicNext').click();document.querySelector('#comicNext').click()");pg.wait_for_timeout(400);pg.screenshot(path="/tmp/pn_map.png")
    ims=[Image.open(f) for f in files];w,h=ims[0].size;cols=4;rows=(len(ims)+3)//4
    s=Image.new('RGB',(cols*(w+6),rows*(h+6)),'white')
    for i,im in enumerate(ims):s.paste(im,((i%cols)*(w+6),(i//cols)*(h+6)))
    s.save('/tmp/panels.png');print(len(ims),s.size,"errs",errs);b.close()
