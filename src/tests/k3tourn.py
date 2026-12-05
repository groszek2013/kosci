from playwright.sync_api import sync_playwright
import json,time
LIB={"three.min.js":"/home/claude/lib/three.min.js","cannon.min.js":"/home/claude/lib/cannon.min.js","firebase-app-compat.min.js":"/home/claude/tests/fbmock3.js"}
def libroute(r):
    for k,v in LIB.items():
        if r.request.url.endswith(k): return r.fulfill(path=v,content_type="application/javascript")
    if "firebase" in r.request.url: return r.fulfill(body="",content_type="application/javascript")
    r.abort()
DB={"nicks":{"groszek":"u1","kumpel":"u2"},"users":{"u1":{"nick":"Groszek","key":"groszek"},"u2":{"nick":"Kumpel","key":"kumpel"}}}
RND=45000;T=int(time.time()*1000)+50000
CLR="document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'))"
def db(pg): return json.loads(pg.evaluate("localStorage.getItem('__mockdb')"))
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    ctx=b.new_context(viewport={"width":412,"height":800});pages=[];errs=[]
    for uid in ("u1","u2"):
        pg=ctx.new_page();pg.on("pageerror",lambda e,u=uid:errs.append(u+":"+str(e)))
        pg.route("**/cdnjs.cloudflare.com/**",libroute);pg.route("**/fonts.googleapis.com/**",lambda r:r.abort())
        init=f"localStorage.setItem('lang','pl');sessionStorage.setItem('__uid','{uid}');window.__tOverride={{tid:'t1',T:{T},noShuffle:true}};window.__tRound={RND};"
        if uid=="u1": init+=f"if(!sessionStorage.getItem('db0')){{sessionStorage.setItem('db0',1);localStorage.setItem('__mockdb',{json.dumps(json.dumps(DB))});localStorage.setItem('kosci-save',JSON.stringify({{gr:2000}}))}}"
        pg.add_init_script(init);pages.append(pg)
    A,B=pages
    for pg in (A,B):
        pg.goto("file:///home/claude/kosci3d.html");pg.wait_for_timeout(1500);pg.evaluate(CLR+";document.querySelector('#loginBtn').click()");pg.wait_for_timeout(800)
    print("early errs",errs);A.wait_for_timeout(1500);A.evaluate(CLR);A.screenshot(path="/tmp/t_herald.png");print("herald:",A.inner_text("#herald") if A.is_visible("#herald") else "-")
    for pg in (A,B):
        pg.evaluate(CLR+";openBuilding('kronika')");pg.wait_for_timeout(300);pg.evaluate("document.querySelector('#tournBtn').click()");pg.wait_for_timeout(500);pg.click("#tReg");pg.wait_for_timeout(800)
    A.wait_for_timeout(800);print("A list:",A.inner_text("#tBody").split('\n')[:4]);A.screenshot(path="/tmp/t_reg.png")
    print("wallet A:",A.evaluate("JSON.parse(localStorage.getItem('kosci-save')).gr"))
    while time.time()*1000<T+4000: A.wait_for_timeout(1000)
    A.wait_for_timeout(2000);d=db(A)['tourn']['t1'];print("draw humans:",d['draw']['humans'],[s.get('nick') or s.get('bot') for s in d['draw']['slots']][:6])
    A.screenshot(path="/tmp/t_r1.png");print("A act:",A.inner_text("#tAct"),"| B act:",B.inner_text("#tAct"))
    A.click("#tPlay");B.wait_for_timeout(600);B.click("#tPlay");A.wait_for_timeout(5000)
    print("A msg:",A.inner_text("#msg"),"| B:",B.inner_text("#msg"))
    for pg in (A,B): pg.evaluate("{const s=__kosci.state();s.scores[0]=1400;s.scores[1]=1400}")
    t0=time.time()
    while time.time()-t0<120:
        if A.is_visible("#end") and B.is_visible("#end"):break
        for me,pg in ((0,A),(1,B)):
            st=pg.evaluate("()=>{const s=__kosci.state();return s?{cur:s.cur,phase:s.phase,busy:s.busy}:null}")
            if not st or st['cur']!=me or st['busy']:continue
            if st['phase']=='start':pg.click("#rollBtn");continue
            if st['phase']=='pick':
                dice=pg.evaluate("__kosci.dice()");act=[d for d in dice if not d['kept'] and not d['parked']]
                cand=[d for d in act if d['v'] in (1,5)]
                if not cand:
                    vals=[d['v'] for d in act];trip=[v for v in set(vals) if vals.count(v)>=3];cand=[d for d in act if trip and d['v']==trip[0]] or act
                for d in cand:pg.mouse.click(d['x'],d['y']);pg.wait_for_timeout(120)
                if pg.is_enabled("#bankBtn"):pg.click("#bankBtn")
        A.wait_for_timeout(400)
    A.wait_for_timeout(1500)
    print("end A:",A.inner_text("#endT") if A.is_visible("#end") else "-","| again:",A.inner_text("#again"),"| B:",B.inner_text("#endT") if B.is_visible("#end") else "-")
    d=db(A)['tourn']['t1'];print("result g0r1a:",d.get('m',{}).get('g0r1a'),"| results so far:",len(d.get('m',{})))
    A.click("#again");A.wait_for_timeout(1000);A.screenshot(path="/tmp/t_back.png");print("back in tourn:",A.is_visible("#tournOv"))
    end=T+5*RND+12000
    while time.time()*1000<end: A.wait_for_timeout(2000)
    A.wait_for_timeout(3000);d=db(A)['tourn']['t1'];print("results:",len(d.get('m',{})),"final:",d.get('m',{}).get('f'))
    A.evaluate(CLR+";openBuilding('kronika')");A.wait_for_timeout(300);A.evaluate("document.querySelector('#tournBtn').click()");A.wait_for_timeout(800);A.screenshot(path="/tmp/t_over.png",full_page=True)
    print("A body:",A.inner_text("#tBody")[:300].replace('\n',' | '))
    A.evaluate(CLR);A.wait_for_timeout(500);print("herald end:",A.inner_text("#herald") if A.is_visible("#herald") else "-")
    print("wallet A:",A.evaluate("JSON.parse(localStorage.getItem('kosci-save')).gr"),"tourn save:",A.evaluate("JSON.stringify(JSON.parse(localStorage.getItem('kosci-save')).tourn)"))
    print("errs",errs);b.close()
