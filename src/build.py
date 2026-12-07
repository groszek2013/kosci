"""Skleja moduły gry w jeden plik i robi wersję angielską.
Użycie: python3 src/build.py   (z katalogu repozytorium)
Wynik: index.html i en.html w katalogu głównym repozytorium.
Wymaga: python3, node oraz pakietów npm acorn i acorn-walk (ścieżka w i18n/translate.py)."""
import os, subprocess
S = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(S)
rd = lambda p: open(os.path.join(S, p), encoding='utf-8').read()
MODS = ['game','paint','village','extra','tourn','tavern','market','hall','inn','home','kuz','board','xmas','trophy','trail','icons_gi','opp','kosciol','kupiec']
TMODS = MODS + ['eko']  # 7.12: zaczynanie na zmianę, czeladnik, przyciski w Kościele – tylko test
t = rd('k3d_template.html')
t = t.replace('/*LOGIC*/', rd('parts/parts_logic.js')).replace('/*SOUND*/', rd('k3d_audio.js')).replace('/*WOOD*/', rd('parts/parts_wood.js'))
t = t.replace('/*GAME3D*/', '\n'.join(rd(f'k3d_{m}.js') for m in MODS))
open(os.path.join(R, 'index.html'), 'w', encoding='utf-8').write(t)
# wersja testowa (test/index.html): przeciwnicy, rarytasy, warsztat; atrapa Firebase, osobny zapis, czas 0, bez service workera
tt = rd('k3d_template.html')
tt = tt.replace('/*LOGIC*/', rd('parts/parts_logic.js')).replace('/*SOUND*/', rd('k3d_audio.js')).replace('/*WOOD*/', rd('parts/parts_wood.js'))
tt = tt.replace('/*GAME3D*/', '\n'.join(rd(f'k3d_{m}.js') for m in TMODS))
import re as _re
fb = _re.findall(r'<script src="https://cdnjs\.cloudflare\.com/ajax/libs/firebase/[^"]*"[^>]*></script>', tt)
assert len(fb) == 3, fb
tt = tt.replace(fb[0], '<script>' + rd('tests/fbmock3.js') + '</script>').replace(fb[1], '').replace(fb[2], '')
tt = tt.replace("'kosci-save'", "'kosci-test-save'").replace("'serviceWorker' in navigator&&", "false&&")
tt = tt.replace("if((L==='en')!==en)location.replace", "if(false)location.replace")
tt = tt.replace('<head>', '<head><base href="../"><meta name="robots" content="noindex"><script>window.KTEST=1;try{const t=JSON.parse(localStorage.getItem("kosci-test-tourn")||"null");if(t&&Date.now()<t.T+6*t.R+600000){window.__tOverride={tid:t.tid,T:t.T,H:t.H||0};window.__tRound=t.R;window.__tLobby=30000}window.__tTarget=3000;const z=JSON.parse(localStorage.getItem("kosci-test-szansa")||"null");if(z&&Date.now()<z.T+3*3600000&&!window.__tOverride){window.__tSzansaT=z.T;window.__tLobby=30000;window.__tRound=360000}const x=JSON.parse(localStorage.getItem("kosci-test-extra")||"null");if(x&&Date.now()<x.T+3*3600000&&!window.__tOverride){window.__tExtraT=x;window.__tLobby=30000;window.__tRound=360000}}catch(e){}</script>', 1)
os.makedirs(os.path.join(R, 'test'), exist_ok=True)
open(os.path.join(R, 'test', 'index.html'), 'w', encoding='utf-8').write(tt)
subprocess.run(['python3', os.path.join(S, 'i18n', 'translate.py'), os.path.join(R, 'index.html'), os.path.join(R, 'en.html')], check=True)
print('ok')
