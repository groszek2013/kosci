from playwright.sync_api import sync_playwright
import os
exec(open('/home/claude/tests/en_test.py').read().split('bad=set()')[0].split('PLW0=')[0])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":390,"height":844},device_scale_factor=2);errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    def site(r):
        u=r.request.url.split("kosci.test/")[1].split("?")[0]
        f={"index.html":"/home/claude/kosci3d.html"}.get(u,"/home/claude/kosci/"+u)
        if os.path.exists(f): return r.fulfill(path=f)
        r.fulfill(status=404,body="")
    pg.route("https://kosci.test/**",site);pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("try{localStorage.setItem('lang','pl')}catch(e){}")
    pg.goto("https://kosci.test/index.html");pg.wait_for_timeout(9000)
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'));openBuilding('kuznia')");pg.wait_for_timeout(1500)
    pg.evaluate("document.querySelector('#kuz .tv-labels .vl[data-k=schematy]').click()");pg.wait_for_timeout(400);pg.screenshot(path="/tmp/f_sch.png")
    pg.evaluate("document.querySelector('#trOv').classList.remove('show');document.querySelector('#kuz .tv-labels .vl[data-k=kowadlo]').click()");pg.wait_for_timeout(400);pg.screenshot(path="/tmp/f_k0.png")
    pg.evaluate("document.querySelector('#trOv').classList.remove('show');trAdd('stal',4);trAdd('wegiel',4);kuSheet()");pg.wait_for_timeout(400);pg.screenshot(path="/tmp/f_k1.png")
    pg.evaluate("document.querySelector('#trOv [data-a=go]').click()");pg.wait_for_timeout(12000);pg.screenshot(path="/tmp/f_play.png")
    print('stal',pg.evaluate("trHave('stal')"))
    fr=pg.frame_locator('#kuPlay iframe');f=[x for x in pg.frames if 'kucie' in x.url][0]
    f.evaluate("window.__dbg.S.res=[.9,.9,.9]");f.evaluate("parent.postMessage({type:'kucie',q:2,tot:.9},'*')");pg.wait_for_timeout(300)
    f.evaluate("parent.postMessage({type:'kucie-close'},'*')");pg.wait_for_timeout(500)
    print('owned',pg.evaluate("owned('spec','kowal2')"),'toast',pg.inner_text('#toast'),'hidden',pg.evaluate("KU.el.hidden"))
    pg.evaluate("document.querySelector('#chestBtn').click();document.querySelector('#shopTabs [data-t=spec]').click()");pg.wait_for_timeout(500);pg.screenshot(path="/tmp/f_chest.png")
    print("errs",errs);b.close()
