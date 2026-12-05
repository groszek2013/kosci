from playwright.sync_api import sync_playwright
import os
exec(open('/home/claude/tests/en_test.py').read().split('bad=set()')[0].split('PLW0=')[0])
CSS={
'A':'''.tv-labels .vl.pl b,.tv-labels .vl b{background:none!important;border:0!important;box-shadow:none!important;padding:0 4px!important;color:#ffe9b8!important;font:400 26px/1 "Pirata One",serif!important;text-shadow:0 2px 4px #000,0 0 10px #000,0 0 22px #ff9a3a99!important}
.tv-labels .vl b svg{display:none!important}.tv-labels .vl small{font-style:italic!important;color:#f3dfb8!important;text-shadow:0 1px 3px #000,0 0 8px #000!important;font-size:12px!important}
.tv-labels .vl::after{width:56px!important;height:7px!important;background:none!important;border-top:1px solid #d9b56a;border-radius:50%;margin-top:2px;order:-1}
.tv-back,.tv-purse{background:none!important;border:0!important;box-shadow:none!important;color:#ffe9b8!important;font:400 22px/1 "Pirata One",serif!important;text-shadow:0 2px 4px #000,0 0 10px #000!important}''',
'B':'''.tv-labels .vl.pl b,.tv-labels .vl b{color:#f6d68a!important;font:400 22px/1 "Pirata One",serif!important;padding:9px 16px 8px!important;border-radius:4px!important;border:2px solid #24130a!important;
background:repeating-linear-gradient(90deg,#0000 0 3px,#00000014 3px 4px),linear-gradient(180deg,#6b4423,#4a2c15 55%,#3a2210)!important;box-shadow:inset 0 1px 0 #a87a4a88,inset 0 -2px 0 #1e0f06,0 6px 12px #000c!important;text-shadow:0 -1px 0 #1a0b03,0 1px 0 #8a5a2a88!important;position:relative}
.tv-labels .vl b svg{display:none!important}.tv-labels .vl b::before,.tv-labels .vl b::after{content:"";position:absolute;top:50%;width:5px;height:5px;margin-top:-2.5px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#c9c2b8,#3a3530)}.tv-labels .vl b::before{left:5px}.tv-labels .vl b::after{right:5px}
.tv-labels .vl small{color:#f3dfb8!important;text-shadow:0 1px 3px #000,0 0 8px #000!important}.tv-labels .vl::after{background:#24130a!important;width:3px!important}
.tv-back,.tv-purse{color:#f6d68a!important;font:400 20px/1 "Pirata One",serif!important;border-radius:4px!important;border:2px solid #24130a!important;background:linear-gradient(180deg,#6b4423,#4a2c15 55%,#3a2210)!important;box-shadow:inset 0 1px 0 #a87a4a88,0 6px 12px #000c!important;text-shadow:0 -1px 0 #1a0b03!important}''',
'C':'''.tv-labels .vl b,.tv-labels .vl.pl b{background:none!important;border:0!important;box-shadow:none!important;padding:0!important;color:#fff3d6!important;font:400 21px/1 "Pirata One",serif!important;text-shadow:0 2px 4px #000,0 0 10px #000!important;display:flex!important;flex-direction:column;align-items:center;gap:6px}
.tv-labels .vl b svg{width:34px!important;height:34px!important;padding:7px;border-radius:50%;color:#ffe2a0!important;background:radial-gradient(circle,#2a160acc 55%,#2a160a00 72%);box-shadow:0 0 0 1.5px #e8c57a,0 0 18px 6px #ffb04a66;animation:pulse 2.2s ease-in-out infinite}
@keyframes pulse{50%{box-shadow:0 0 0 1.5px #ffe6a8,0 0 28px 10px #ffb04a99}}
.tv-labels .vl small{color:#f3dfb8!important;text-shadow:0 1px 3px #000,0 0 8px #000!important}.tv-labels .vl::after{display:none!important}
.tv-back,.tv-purse{background:#1a0e07b3!important;border:1px solid #e8c57a88!important;color:#ffe9b8!important;box-shadow:none!important;font:400 19px/1 "Pirata One",serif!important}'''}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":390,"height":844},device_scale_factor=2)
    def site(r):
        u=r.request.url.split("kosci.test/")[1].split("?")[0]
        f={"index.html":"/home/claude/kosci3d.html"}.get(u,"/home/claude/kosci/"+u)
        if os.path.exists(f): return r.fulfill(path=f)
        r.fulfill(status=404,body="")
    pg.route("https://kosci.test/**",site);pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("try{localStorage.setItem('lang','pl')}catch(e){}")
    pg.goto("https://kosci.test/index.html");pg.wait_for_timeout(8000)
    pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'));openBuilding('karczma')");pg.wait_for_timeout(1500)
    pg.screenshot(path="/tmp/sty_0.png")
    for k,c in CSS.items():
        pg.evaluate("c=>{let s=document.getElementById('mock');if(!s){s=document.createElement('style');s.id='mock';document.head.appendChild(s)}s.textContent=c;dispatchEvent(new Event('resize'))}",c);pg.wait_for_timeout(600)
        pg.screenshot(path=f"/tmp/sty_{k}.png")
    b.close()
