import sys;sys.path.insert(0,'/home/claude/tests')
from k3 import page
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-sandbox","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"])
    pg=page(b);pg.evaluate("localStorage.setItem('kosci-save',JSON.stringify(Object.assign(JSON.parse(localStorage.getItem('kosci-save')||'{}'),{gr:5000})))");pg.reload();pg.wait_for_timeout(2500);pg.evaluate("document.querySelectorAll('.ov.show').forEach(o=>o.classList.remove('show'));openBuilding('karczma')");pg.wait_for_timeout(300);pg.click("#playAi");pg.wait_for_timeout(300)
    for d in ['easy','normal','hard']:
        pg.click(f'#diffs button[data-d="{d}"]');pg.fill("#stakeIn","999");pg.dispatch_event("#stakeIn","input")
        a=pg.input_value("#stakeIn");pg.click('#chips button[data-v="all"]');m=pg.input_value("#stakeIn")
        print(d,"typed 999 ->",a,"| Maks ->",m,"|",pg.inner_text("#prepWin"),"|",pg.inner_text("#diffDesc")[-30:])
    pg.fill("#stakeIn","999");pg.click("#prepGo");pg.wait_for_timeout(500);print("wallet after start:",pg.evaluate("JSON.parse(localStorage.getItem('kosci-save')).gr"),"stake:",pg.evaluate("__kosci.state().stake"))
    pg.screenshot(path="/tmp/econ.png");print([e for e in pg.errs if 'ERR_FILE' not in e]);b.close()
