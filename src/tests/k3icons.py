from playwright.sync_api import sync_playwright
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    r.abort()
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":412,"height":750},device_scale_factor=2)
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script("localStorage.setItem('kosci-save',JSON.stringify({gr:60000,stats:{aiWins:600,wins_easy:60,wins_normal:120,wins_hard:120,games:600,streakBest:12,comeback:6,cleanWin:12,grEarned:200000,maxBet:6000,bestTurn:6000,str16:30,str15:60,str26:60,ones3:60,k4:60,k5:30,k6:4,hot:250,farkles:600,localGames:60,loans:1,tutorial:1},owned:{skin:{ivory:1,ebony:1,gold:1,a:1,b:1,c:1,d:1,e:1},spec:{a:1,b:1,c:1,d:1,e:1,f:1,g:1},board:{a:1,b:1,c:1,d:1,e:1,f:1},table:{a:1,b:1,c:1,d:1,e:1}}}))")
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(1700);pg.screenshot(path="/tmp/toast.png",clip={"x":0,"y":0,"width":412,"height":100})
    html=pg.evaluate("""()=>{const a=[...document.querySelectorAll('#achList')];return null}""")
    pg.click("#achBtn");pg.wait_for_timeout(300)
    # gallery: medal svgs only, in a grid
    pg.evaluate("""()=>{const svgs=[...document.querySelectorAll('#achList .medal')].map(s=>s.outerHTML).join('');document.body.innerHTML='<div style="display:grid;grid-template-columns:repeat(10,1fr);gap:6px;padding:8px;background:#2a1a0e">'+svgs+'</div>';document.querySelectorAll('svg').forEach(s=>{s.style.width='38px';s.style.height='38px'})}""")
    pg.wait_for_timeout(200);pg.screenshot(path="/tmp/icons.png",full_page=True);b.close()
