from playwright.sync_api import sync_playwright
import os,sys,json
exec(open('/home/claude/tests/en_test.py').read().split('bad=set()')[0].split('PLW0=')[0])
MODE=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    ctx=b.new_context(viewport={"width":390,"height":844},device_scale_factor=2);pg=ctx.new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    if MODE=='real':
        pg.clock.install(time="2026-12-06T10:00:00+01:00")
    def site(r):
        u=r.request.url.split("kosci.test/")[1].split("?")[0]
        f={"index.html":"/home/claude/kosci3d.html"}.get(u,"/home/claude/kosci/"+u)
        if os.path.exists(f): return r.fulfill(path=f)
        r.fulfill(status=404,body="")
    pg.route("https://kosci.test/**",site);pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("try{localStorage.setItem('lang','pl')}catch(e){}")
    pg.goto("https://kosci.test/index.html"+("?mikolaj=podglad" if MODE=='prev' else ""));pg.wait_for_timeout(8000)
    sv=lambda:json.loads(pg.evaluate("localStorage.getItem('kosci-save')") or '{}')
    print("before gr:",sv().get('gr'),"skins:",list((sv().get('owned') or {}).get('skin',{}).keys()))
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'))");pg.wait_for_timeout(2500)
    print("snow:",pg.evaluate("!!document.getElementById('snow')"),"herald:",pg.inner_text('#heraldT')[:70])
    pg.screenshot(path=f"/tmp/x_vil_{MODE}.png")
    pg.evaluate("openBuilding('tablica')");pg.wait_for_timeout(800);pg.screenshot(path=f"/tmp/x_board_{MODE}.png")
    pg.click('.bd-note[data-k="gift"]');pg.wait_for_timeout(900);pg.screenshot(path=f"/tmp/x_gift_{MODE}.png")
    pg.click('.gf-box');pg.wait_for_timeout(500);pg.screenshot(path=f"/tmp/x_open_{MODE}.png");pg.wait_for_timeout(1500);pg.screenshot(path=f"/tmp/x_card_{MODE}.png")
    pg.click('.gf-close');pg.wait_for_timeout(500)
    print("after gr:",sv().get('gr'),"skins:",list((sv().get('owned') or {}).get('skin',{}).keys()),"gifts:",sv().get('gifts'),"gift note still:",pg.evaluate("!!document.querySelector('.bd-note[data-k=gift]')"))
    print("errs",errs);b.close()
