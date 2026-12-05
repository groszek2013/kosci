import sys,json,time
sys.path.insert(0,'/tmp')
from k3 import page
from playwright.sync_api import sync_playwright
shots=set(sys.argv[1:])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=page(b)
    pg.screenshot(path="/tmp/k_start.png")
    LOCAL=bool(__import__("os").environ.get("LOCAL"))
    if LOCAL:
        pg.click("#playLocal");pg.fill("#n1","Groszek");pg.fill("#n2","Kumpel");pg.select_option("#targetL","1500");pg.click("#localForm button[type=submit]")
    else:
        pg.click("#playAi");pg.wait_for_timeout(300)
        DIFF=__import__("os").environ.get("DIFF","normal")
        pg.click(f'#diffs button[data-d="{DIFF}"]');pg.select_option("#targetP","1500");pg.fill("#stakeIn","50");pg.dispatch_event("#stakeIn","input")
        print("prep:",pg.inner_text("#prepWin"),"wallet:",pg.inner_text("#prepWallet"))
        pg.click("#prepGo")
    pg.wait_for_timeout(500)
    t0=time.time();misses=0;clicks=0;took={}
    while time.time()-t0<420:
        if pg.is_visible("#end"): break
        st=pg.evaluate("()=>{const s=__kosci.state();return {cur:s.cur,phase:s.phase,busy:s.busy}}")
        if (st['cur']==1 and not LOCAL) or st['busy']:
            if st['cur']==1 and 'ai' not in took and pg.evaluate("__kosci.dice().filter(d=>d.kept).length")>=1:
                pg.wait_for_timeout(1500);pg.screenshot(path="/tmp/k_ai.png");took['ai']=1
            pg.wait_for_timeout(300);continue
        if st['phase']=='start': pg.click("#rollBtn");pg.wait_for_timeout(500);continue
        if st['phase']=='pick':
            dice=pg.evaluate("__kosci.dice()")
            cand=[d for d in dice if not d['kept'] and not d['parked'] and d['v'] in (1,5)]
            if not cand:
                vals=[d['v'] for d in dice if not d['kept'] and not d['parked']]
                trip=[v for v in set(vals) if vals.count(v)>=3]
                cand=[d for d in dice if not d['kept'] and not d['parked'] and trip and d['v']==trip[0]]
                if not cand: # straight etc: select all
                    cand=[d for d in dice if not d['kept'] and not d['parked']]
            for d in cand:
                pg.mouse.click(d['x'],d['y']);clicks+=1
                pg.wait_for_timeout(150)
                now=pg.evaluate(f"__kosci.dice()[{d['i']}].sel")
                if not now: misses+=1
            if LOCAL and st['cur']==1 and 'p2' not in took: pg.wait_for_timeout(1500);pg.screenshot(path='/tmp/k_p2.png');took['p2']=1
            if 'toast' not in took and pg.evaluate("document.querySelector('#toast').classList.contains('show')"): pg.screenshot(path="/tmp/toast.png");took['toast']=1
            if 'sel' not in took: pg.wait_for_timeout(500);pg.screenshot(path="/tmp/k_sel.png");took['sel']=1
            if pg.is_enabled("#bankBtn"):
                t=int(pg.inner_text('#t%d'%st['cur']))
                kept=len([d for d in dice if d['kept']])+len(cand)
                if t>=300 or kept>=4: pg.click("#bankBtn")
                else:
                    pg.click("#rollBtn")
                    if 'keep' not in took: pg.wait_for_timeout(2500);pg.screenshot(path="/tmp/k_keep.png");took['keep']=1
            else:
                # deselect all and try selecting everything that scores via bank fallback
                for d in cand: pg.mouse.click(d['x'],d['y']);pg.wait_for_timeout(100)
                print("could not select valid set", [d['v'] for d in dice if not d['kept']]);break
            pg.wait_for_timeout(400);continue
        pg.wait_for_timeout(300)
    print("end visible:",pg.is_visible("#end"),pg.inner_text("#endT") if pg.is_visible("#end") else "", pg.inner_text("#s0"),pg.inner_text("#s1"),"clicks",clicks,"misses",misses,"time",int(time.time()-t0))
    if pg.is_visible("#end"):
        pg.click("#again");pg.wait_for_timeout(500);print("again ->",("prep" if pg.is_visible("#prep") else "game"),"end hidden:",not pg.is_visible("#end"))
    print("wallet after:",pg.evaluate("JSON.parse(localStorage.getItem('kosci-save')).gr"),"stats:",pg.evaluate("JSON.stringify(JSON.parse(localStorage.getItem('kosci-save')).stats)"))
    sv=pg.evaluate("JSON.parse(localStorage.getItem('kosci-save'))");print("ach:",list(sv['ach'].keys()),"gr:",sv['gr'])
    pg.click("#endMenu") if pg.is_visible("#endMenu") else None
    if pg.is_visible("#prep"): pg.click("#prepBack")
    pg.wait_for_timeout(300);pg.click("#achBtn");pg.wait_for_timeout(300);pg.screenshot(path="/tmp/ach.png");print(pg.inner_text("#achSum"));pg.click("#closeAch")
    pg.click("#statBtn");pg.wait_for_timeout(300);pg.screenshot(path="/tmp/stat.png");pg.click("#closeStat")
    print([e for e in pg.errs if 'ERR_FAILED' not in e])
    b.close()
