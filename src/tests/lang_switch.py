from playwright.sync_api import sync_playwright
import os
exec(open('/home/claude/tests/en_test.py').read().split('bad=set()')[0].split('PLW0=')[0])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    ctx=b.new_context(viewport={"width":390,"height":844},locale="en-US");pg=ctx.new_page()
    def site(r):
        u=r.request.url.split("kosci.test/")[1].split("?")[0]
        f={"index.html":"/home/claude/kosci3d.html","":"/home/claude/kosci3d.html","en.html":"/home/claude/en.html"}.get(u,"/home/claude/kosci/"+u)
        if os.path.exists(f): return r.fulfill(path=f)
        r.fulfill(status=404,body="")
    pg.route("https://kosci.test/**",site);pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.goto("https://kosci.test/?pokoj=ABCDE");pg.wait_for_timeout(3000);print("auto (en-US browser):",pg.url)
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'));document.querySelector('#settings').classList.add('show')")
    pg.click('#langSeg button[data-lang=pl]');pg.wait_for_timeout(3000);print("after Polski:",pg.url,pg.evaluate("document.documentElement.lang"),pg.evaluate("localStorage.getItem('lang')"))
    pg.goto("https://kosci.test/en.html");pg.wait_for_timeout(2500);print("en.html with pl pref:",pg.url)
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'));document.querySelector('#settings').classList.add('show')")
    pg.click('#langSeg button[data-lang=en]');pg.wait_for_timeout(2500);print("after English:",pg.url,pg.evaluate("document.title"))
    b.close()
