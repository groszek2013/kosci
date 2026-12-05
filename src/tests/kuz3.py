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
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'))");pg.wait_for_timeout(600)
    pg.screenshot(path="/tmp/kz_v.png")
    pg.evaluate("openBuilding('kuznia')");pg.wait_for_timeout(2500);pg.screenshot(path="/tmp/kz1.png")
    pg.evaluate("window.__trShift=0;trAdd('drewno',17);document.querySelector('#kuz .tv-labels .vl[data-k=mielerz]').click()");pg.wait_for_timeout(400);pg.evaluate("document.querySelector('#trOv [data-a=plus]').click()");pg.wait_for_timeout(200);pg.evaluate("document.querySelector('#trOv [data-a=max]').click()");pg.wait_for_timeout(300);pg.screenshot(path="/tmp/kz_m.png");print('sum:',pg.inner_text('#trOv .fg-sum'))
    pg.evaluate("document.querySelector('#trOv [data-a=go]').click()");pg.wait_for_timeout(2500);print('cd:',pg.inner_text('#trOv .fg-cd'));pg.screenshot(path='/tmp/cd.png');pg.evaluate("document.querySelector('#trOv').classList.remove('show')");pg.wait_for_timeout(1200);print('lab:',pg.inner_text('#kuz .vl[data-k=mielerz]'));pg.evaluate("fgSheet('mielerz')")
    pg.evaluate("window.__trShift=721*60000;fgSheet('mielerz')");pg.wait_for_timeout(300);pg.evaluate("document.querySelector('#trOv [data-a=claim]').click()");pg.wait_for_timeout(300);print("wegiel:",pg.evaluate("trHave('wegiel')"),"drewno:",pg.evaluate("trHave('drewno')"))
    pg.evaluate("document.querySelector('#trOv').classList.remove('show');trAdd('ruda',4);fgSheet('dymarka')");pg.wait_for_timeout(300);pg.evaluate("document.querySelector('#trOv [data-a=go]').click()");pg.wait_for_timeout(300)
    pg.evaluate("document.querySelector('#trOv').classList.remove('show');kuzHide()");pg.wait_for_timeout(1500);pg.screenshot(path="/tmp/kz_v2.png")
    print("errs",errs);b.close()
