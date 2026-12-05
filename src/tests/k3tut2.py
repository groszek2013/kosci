import sys,time,re
sys.path.insert(0,'/tmp')
from k3 import page
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=page(b);pg.click("#tutBtn");pg.wait_for_timeout(600)
    print("coach start:",pg.inner_text("#coachT")[:90]);pg.screenshot(path="/tmp/tut0.png")
    t0=time.time();shots=0
    while time.time()-t0<400:
        if pg.is_visible("#end"):break
        if pg.is_visible("#tutDone") and pg.evaluate("__kosci.state().phase")=='start' and pg.evaluate("__kosci.state().cur")==0:
            print("goal shows:",pg.inner_text("#goal"),"| coach:",pg.inner_text("#coachT")[:70]);pg.screenshot(path="/tmp/tutdone.png");pg.click("#tutDone");pg.wait_for_timeout(1500);continue
        st=pg.evaluate("()=>{const s=__kosci.state();return {cur:s.cur,phase:s.phase,busy:s.busy}}")
        if st['cur']==1 or st['busy']:pg.wait_for_timeout(300);continue
        if st['phase']=='start':pg.click("#rollBtn");pg.wait_for_timeout(400);continue
        if st['phase']=='pick':
            hints=pg.evaluate("__kosci.state().dice.map((d,i)=>d.hint?i:-1).filter(i=>i>=0)")
            if shots==0:pg.wait_for_timeout(600);pg.screenshot(path="/tmp/tut1.png");print("coach pick:",pg.inner_text("#coachT")[:100],"hints",hints);shots=1
            dice=pg.evaluate("__kosci.dice()")
            for i in hints:pg.mouse.click(dice[i]['x'],dice[i]['y']);pg.wait_for_timeout(120)
            if shots==1:pg.wait_for_timeout(300);pg.screenshot(path="/tmp/tut2.png");print("coach sel:",pg.inner_text("#coachT")[:120]);shots=2
            if not pg.is_enabled("#bankBtn"):print("bank disabled?!",hints);break
            pg.click("#bankBtn");pg.wait_for_timeout(400);continue
        pg.wait_for_timeout(300)
    print("end:",pg.is_visible("#end"),pg.inner_text("#endT") if pg.is_visible("#end") else "",pg.inner_text("#endP") if pg.is_visible("#end") else "")
    print("save tut:",pg.evaluate("JSON.parse(localStorage.getItem('kosci-save')).stats"))
    print([e for e in pg.errs if 'ERR_FAILED' not in e]);b.close()
