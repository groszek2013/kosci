from playwright.sync_api import sync_playwright
import os,sys
exec(open('/home/claude/tests/en_test.py').read().split('bad=set()')[0].split('PLW0=')[0])
H=int(sys.argv[1]) if len(sys.argv)>1 else 700
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":390,"height":H},device_scale_factor=2);errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    def site(r):
        u=r.request.url.split("kosci.test/")[1].split("?")[0]
        f={"index.html":"/home/claude/kosci3d.html"}.get(u,"/home/claude/kosci/"+u)
        if os.path.exists(f): return r.fulfill(path=f)
        r.fulfill(status=404,body="")
    pg.route("https://kosci.test/**",site);pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("try{localStorage.setItem('lang','pl')}catch(e){}")
    pg.goto("https://kosci.test/index.html");pg.wait_for_timeout(9000)
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'))")
    for k in ['pasieka','kamien']:
        pg.evaluate(f"trOpen();trSheet('{k}')");pg.wait_for_timeout(500)
        print(k,pg.evaluate("(()=>{const s=document.querySelector('#trOv .sheet');return [s.scrollHeight,s.clientHeight,innerHeight]})()"))
        pg.screenshot(path=f"/tmp/trs_{k}.png")
    print("errs",errs);b.close()
