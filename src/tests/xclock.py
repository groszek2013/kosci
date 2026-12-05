from playwright.sync_api import sync_playwright
import os,sys,json
exec(open('/home/claude/tests/en_test.py').read().split('bad=set()')[0].split('PLW0=')[0])
T=sys.argv[1]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    ctx=b.new_context(viewport={"width":390,"height":844},device_scale_factor=2);pg=ctx.new_page();errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.clock.install(time=T)
    def site(r):
        u=r.request.url.split("kosci.test/")[1].split("?")[0]
        f={"index.html":"/home/claude/kosci3d.html"}.get(u,"/home/claude/kosci/"+u)
        if os.path.exists(f): return r.fulfill(path=f)
        r.fulfill(status=404,body="")
    pg.route("https://kosci.test/**",site);pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("try{localStorage.setItem('lang','pl')}catch(e){}")
    pg.goto("https://kosci.test/index.html");pg.wait_for_timeout(8000)
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'))");pg.wait_for_timeout(2500)
    her=pg.inner_text('#heraldT')[:60]
    pg.evaluate("openBuilding('tablica')");pg.wait_for_timeout(700)
    notes=pg.evaluate("[...document.querySelectorAll('.bd-note')].map(n=>n.dataset.k)")
    res=''
    if 'giftlock' in notes:
        pg.screenshot(path="/tmp/xc_eve.png");pg.click('.bd-note[data-k="giftlock"]');pg.wait_for_timeout(600);res='locked; gift overlay: '+str(pg.evaluate("!!document.getElementById('giftOv')"))
    if 'gift' in notes:
        pg.click('.bd-note[data-k="gift"]');pg.wait_for_timeout(600);pg.click('.gf-box');pg.wait_for_timeout(2000);pg.click('.gf-close');pg.wait_for_timeout(600)
        sv=json.loads(pg.evaluate("localStorage.getItem('kosci-save')"));res=f"claimed gr={sv.get('gr')} gifts={sv.get('gifts')} notes after={pg.evaluate('[...document.querySelectorAll(\".bd-note\")].map(n=>n.dataset.k)')}"
    print(T,"| snow:",pg.evaluate("!!document.getElementById('snow')"),"| herald:",her,"| notes:",notes,"|",res,"| errs",errs)
    b.close()
