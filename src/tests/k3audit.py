from playwright.sync_api import sync_playwright
import json,os
W,H=int(os.environ.get("VW",360)),int(os.environ.get("VH",640));P=os.environ.get("P","a")
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/home/claude/tests/fbmock3.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
DB={".info":{"connected":True},"nicks":{"groszek":"u1","kola":"u2"},"users":{"u1":{"nick":"Groszek","key":"groszek"},"u2":{"nick":"Kola","key":"kola"}},"friends":{"u1":{"u2":{"nick":"Kola"}}},"friendReq":{"u1":{"u3":{"nick":"Wojtek"}}}}
shots=[]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":W,"height":H},device_scale_factor=1);errs=[];pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
    pg.add_init_script(f"sessionStorage.setItem('__uid','u1');localStorage.setItem('__mockdb',{json.dumps(json.dumps(DB))});localStorage.setItem('kosci-save',JSON.stringify({{gr:830,stats:{{games:12,aiWins:7,aiLosses:5,str15:3}},ach:{{aiWins_1:1,aiWins_5:1}}}}))")
    def S(n):pg.wait_for_timeout(350);f=f"/tmp/au_{P}_{n}.png";pg.screenshot(path=f);shots.append(f)
    pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(2000);pg.evaluate("document.querySelector('#questOv').classList.remove('show')");S("01start_out")
    pg.click("#loginBtn");pg.wait_for_timeout(800);S("02start_in")
    pg.evaluate("document.querySelector('#start .sheet').scrollTop=9999");S("03start_bottom")
    pg.evaluate("document.querySelector('#start .sheet').scrollTop=0")
    pg.click("#playAi");S("04prep");pg.click("#prep .xclose")
    pg.click("#shopBtn");S("05shop_skin");pg.click('#shopTabs [data-t="spec"]');S("06shop_spec");pg.click('#shopTabs [data-t="board"]');S("07shop_board");pg.click('#shopTabs [data-t="table"]');S("08shop_table");pg.click("#shop .xclose")
    pg.click("#achBtn");S("09ach");pg.click("#achOv .xclose")
    pg.click("#statBtn");S("10stats");pg.click("#statOv .xclose")
    pg.click("#setBtnStart");S("11settings");pg.evaluate("document.querySelector('#settings .sheet').scrollTop=9999");S("12settings_bottom");pg.click("#settings .xclose")
    pg.click("#friendsBtn");S("13friends");pg.click("#friendsOv .xclose")
    pg.click("#playRoom");S("14room_menu");pg.click("#rmNew");S("15room_create");pg.fill("#rmStake","0");pg.click("#rmCreateGo");pg.wait_for_timeout(600);S("16room_wait")
    pg.click("#roomOv .xclose");pg.wait_for_timeout(300)
    pg.click("#playLocal");S("17local_form");pg.click("#localBack")
    pg.click("#playAi");pg.click("#prepGo");pg.wait_for_timeout(500);S("18game");pg.click("#shoutBtn");S("19shouts");pg.click("#shoutBtn")
    pg.click("#menuBtn");S("20menu");pg.click("#menu .xclose")
    pg.evaluate("()=>{document.querySelector('#endT').textContent='Karczmarz wygrywa';document.querySelector('#endP').textContent='4200 do 3100. Kości bywają złośliwe. Tracisz 50 gr.';document.querySelector('#end').classList.add('show')}");S("21end")
    print("errs",errs);b.close()
from PIL import Image
ims=[Image.open(f) for f in shots];cols=6;rows=(len(ims)+cols-1)//cols
w,h=ims[0].size;sheet=Image.new('RGB',(cols*(w+8),rows*(h+8)),'white')
for i,im in enumerate(ims):sheet.paste(im,((i%cols)*(w+8),(i//cols)*(h+8)))
sheet.save(f'/tmp/audit_{P}.png');print(len(ims),sheet.size)
