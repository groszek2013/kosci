from playwright.sync_api import sync_playwright
import os
exec(open('/home/claude/tests/en_test.py').read().split('bad=set()')[0].split('PLW0=')[0])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader"])
    pg=b.new_page(viewport={"width":390,"height":844})
    def site(r):
        u=r.request.url.split("kosci.test/")[1].split("?")[0]
        f={"index.html":"/home/claude/kosci3d.html"}.get(u,"/home/claude/kosci/"+u)
        if os.path.exists(f): return r.fulfill(path=f)
        r.fulfill(status=404,body="")
    pg.route("https://kosci.test/**",site);pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("try{localStorage.setItem('lang','pl')}catch(e){}")
    pg.goto("https://kosci.test/index.html");pg.wait_for_timeout(6000)
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'));openBuilding('tablica')");pg.wait_for_timeout(600)
    pg.evaluate("(()=>{const s=document.createElement('style');s.textContent='.bd-img .bd-notes{align-items:start}';document.head.appendChild(s)})()");pg.wait_for_timeout(200)
    print(pg.evaluate("(()=>{const n=document.querySelector('.bd-note');const c=getComputedStyle(n);const g=getComputedStyle(n.parentNode);return [c.paddingTop,c.paddingBottom,c.boxSizing,c.lineHeight,g.gridTemplateRows,g.gridAutoRows,n.querySelector('span').offsetHeight,n.querySelector('b').offsetHeight]})()"))
    print(pg.evaluate("[...document.querySelectorAll('.bd-note')].map(n=>{const c=getComputedStyle(n);return [n.dataset.k,n.offsetHeight,n.scrollHeight,c.height,c.overflow,c.maxHeight,c.display]})"))
    b.close()
