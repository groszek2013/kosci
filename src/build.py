"""Skleja moduły gry w jeden plik i robi wersję angielską.
Użycie: python3 src/build.py   (z katalogu repozytorium)
Wynik: index.html i en.html w katalogu głównym repozytorium.
Wymaga: python3, node oraz pakietów npm acorn i acorn-walk (ścieżka w i18n/translate.py)."""
import os, subprocess
S = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(S)
rd = lambda p: open(os.path.join(S, p), encoding='utf-8').read()
MODS = ['game','paint','village','extra','tourn','tavern','market','hall','inn','home','kuz','board','xmas','trophy','trail']
t = rd('k3d_template.html')
t = t.replace('/*LOGIC*/', rd('parts/parts_logic.js')).replace('/*SOUND*/', rd('k3d_audio.js')).replace('/*WOOD*/', rd('parts/parts_wood.js'))
t = t.replace('/*GAME3D*/', '\n'.join(rd(f'k3d_{m}.js') for m in MODS))
open(os.path.join(R, 'index.html'), 'w', encoding='utf-8').write(t)
subprocess.run(['python3', os.path.join(S, 'i18n', 'translate.py'), os.path.join(R, 'index.html'), os.path.join(R, 'en.html')], check=True)
print('ok')
