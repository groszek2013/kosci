from playwright.sync_api import sync_playwright
import os,json
exec(open('/home/claude/tests/en_test.py').read().split('bad=set()')[0].split('PLW0=')[0])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    ctx=b.new_context(viewport={"width":390,"height":844},device_scale_factor=2);pg=ctx.new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    def site(r):
        u=r.request.url.split("kosci.test/")[1].split("?")[0]
        f={"index.html":"/home/claude/kosci3d.html"}.get(u,"/home/claude/kosci/"+u)
        if os.path.exists(f): return r.fulfill(path=f)
        r.fulfill(status=404,body="")
    pg.route("https://kosci.test/**",site);pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("try{localStorage.setItem('lang','pl')}catch(e){}")
    pg.goto("https://kosci.test/index.html");pg.wait_for_timeout(9000);print("early",errs[:2],pg.url)
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'))")
    pg.evaluate("document.querySelector('#chestBtn').click();document.querySelector('#shopTabs [data-t=trophy]').click()");pg.wait_for_timeout(500)
    pg.screenshot(path="/tmp/tr0.png");print("empty:",pg.evaluate("[...document.querySelectorAll('.tr-slot b')].map(b=>b.textContent)"))
    pg.evaluate("trophyAward(Date.parse('2026-12-06T20:00:00+01:00'),2);trophyAward(Date.parse('2026-12-13T20:00:00+01:00'),3);document.querySelector('#shopTabs [data-t=trophy]').click()");pg.wait_for_timeout(800)
    pg.screenshot(path="/tmp/tr1.png")
    print("pub:",pg.evaluate("JSON.stringify({t:pubData().troph,w:pubData().tw})"))
    pg.evaluate("document.querySelector('#shop').classList.remove('show');document.querySelector('#shopBtn').click()");print("buy tabs:",pg.evaluate("[...document.querySelectorAll('#shopTabs button')].map(b=>b.textContent)"))
    pg.evaluate("trophyProfile(pubData());document.querySelector('#profOv').classList.add('show')");pg.wait_for_timeout(400);pg.screenshot(path="/tmp/tr2.png")
    print("errs",errs);b.close()
