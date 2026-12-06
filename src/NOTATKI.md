# Kości w karczmie — notatki dla nowej rozmowy

Gra: https://groszek2013.github.io/kosci/ (polska), `en.html` (angielska). Repozytorium: groszek2013/kosci (GitHub Pages z gałęzi głównej).
Odpowiadaj zawsze po polsku.

## Zasady współpracy
- Żadnych haseł ani tokenów w czacie.
- Zwykłe poprawki gry wrzucamy od razu (commit + push). Inne publikacje tylko po wyraźnym „tak”.
- Nigdy nie nadpisujemy automatycznie danych graczy w chmurze.
- Nie używamy grafik ani modeli z gry KCD (prawa autorskie).
- Pobieranie plików z sieci tylko za zgodą.

## Budowanie i wrzucanie
1. Źródła są w `src/`: moduły `k3d_*.js`, szablon `k3d_template.html`, `parts/`.
2. `python3 src/build.py` skleja moduły w `index.html` i robi `en.html` (słownik `src/i18n/en_dict.py`, słownik `D`).
   UWAGA: emoji w kodzie (poza BMP) psuło pozycje tłumaczeń — naprawione w `translate.py` 2.20 (mapowanie UTF-16). Po budowie sprawdź, czy `en.html` startuje bez błędów.
   `src/i18n/missing.json` po budowie powinien zawierać tylko „Język / Language”. Brakujące tłumaczenia dopisuj do `en_dict.py` (`D.update({...})`).
   Tłumacz potrzebuje node oraz npm `acorn` i `acorn-walk` (ścieżka na górze `translate.py`, `/opt/npm-tools/node_modules`; w kontenerze Claude są w `/opt/node-tools/node_modules`, wystarczy dowiązanie).
3. Podbij `VERSION` w `src/k3d_game.js` i `V='kosci-vX.XX'` w `sw.js` (service worker, PWA).
4. Commit z dopiskiem Co-Authored-By, push. Strona odświeża się po ok. minucie.

Kolejność modułów: game, paint, village, extra, tourn, tavern, market, hall, inn, home, kuz, board, xmas, trophy, trail
(`k3d_camp.js`, `k3d_comic3d.js`, `k3d_kcd.js` nie są wkładane do gry).

## Pułapki w kodzie
- Cały kod gry siedzi w jednym bloku `{...}`: `const`/`let` NIE są globalne (testy nie widzą np. `SAVE`), deklaracje `function` są.
- Strefa TDZ: zmienne używane przez funkcje wywoływane przy starcie muszą być `var` albo zdefiniowane wcześniej (tak padał przycisk Szlak w 2.00).
- Czas wypraw i pieców tylko z serwera: `tNow()`/`trNow()` (offset z `.info/serverTimeOffset`), `trTimeOk()`.
- Firebase (Realtime DB, plan Spark), three.js r128. Klucz `apiKey` w kodzie jest publiczny z założenia.

## Testy
`src/tests/*.py`: Playwright + `fbmock3.js` (atrapa Firebase). Chrome z flagami swiftshader, lokalny three.js.
Najważniejsze: `trail.py` (szlak), `kuz2.py` (kuźnia), `forge.py` (kucie), `inn_top.py`, `troph.py`.
Część starych testów (k3online, k3tourn) klika przyciski, których już nie ma: to nie są błędy gry.

## Wersja 2.21 (6.12.2026, „wrzucaj” Patryka)
- Do gry weszły moduły `icons_gi` i `opp` (wcześniej tylko test): przeciwnicy na szlaku, schematy, kucie kości, stojak na narzędzia, Warsztat stolarza (dom z beczkami, wnętrze v/warsztat.jpg, stolarz gada), minigra stolarza 3D (kuc/stolarz.html), miniatury 3D (v/th), skup nadwyżek, ulepszenia chaty i kuźni, limit stawki online 500 gr, poprawki ekonomii.
- Test i gra mają teraz te same moduły (MODS w build.py); test różni się tylko KTEST=1 (zero czekania, grosze, panel testowy), atrapą Firebase i osobnym zapisem.

## Co jest w grze (wersja 2.19)
- Wioska z malowanymi scenami: Karczma (gra z karczmarzem, zakłady do 50/200/500 gr), Targ (wzory, plansze, stoły, narzędzia; kości specjalne już NIE są sprzedawane), Ratusz (turniej, osiągnięcia), Zajazd (ranking top 5 na pergaminach, gra online), Twoja chata (skrzynia, konto, kot), Tablica (wieści, zadania, nagrody), Kuźnia.
- Szlak (`k3d_trail.js`): mapa, wyprawy na czas (las, kopalnia, kamieniołom, jezioro, pasieka), siły (max 100, +10/h), narzędzia z trwałością, jedzenie w karczmie, surowa ryba i miód psują się po 48 h. Miejsca „Wkrótce”: puszcza, sztolnia, pole, obóz, klasztor, ruiny.
- Kuźnia: mielerz (1 drewno → 1 węgiel), dymarka (1 ruda + 1 węgiel → 1 żelazo), palenisko (1 żelazo + 1 węgiel → 1 stal). Czas = baza + za sztukę, do 50 sztuk naraz, żywy licznik.
- Kowadło: minigra 3D kucia (`kuc/kucie.html` w iframe; miech, kowadło, hartowanie). Wynik: nieudane / zwykła / dobra / mistrzowska robota. Każda kość ma swój wygląd, jakość dokłada wykończenie.
- Schematy: na start tylko Kość kowala. Pozostałe 17 mają zdobywać się WYŁĄCZNIE od przeciwników na szlaku (jeszcze ich nie ma). Drop z wypraw jest w kodzie, ale wyłączony (`SCH_DROP=0`). Schematów nie sprzedajemy.
  Poziomy (`r` w `SCHEM`, `k3d_trail.js`): Zwykła (pergamin) – kowala, krzywa, pielgrzyma, drwala, pszczelarza, rybaka, górnika, parobka; Rzadka (granat) – diabła, kupca, mnicha, zbójnika, najemnika; Legendarna (złoto) – królewska, hazardzisty, szczęściarza, rycerza, upiora. `at` = miejsce na szlaku, z którego przeciwnika ma wypadać. ZASADA: schematy (kości, plansz, stołów) wypadają TYLKO z 6 miejsc specjalnych (Puszcza, Sztolnia, Pole bitwy, Obóz zbójców, Klasztor, Ruiny zamku), nigdy z miejsc wydobycia (Las, Kopalnia, Kamieniołom, Jezioro, Pasieka). Bonusy kości = wagi oczek w `SPECIAL` (`k3d_game.js`).
- Zestaw (2.12): w skrzyni, zakładka Kości specjalne, pasek 6 miejsc na stole. Stuknij miejsce i wybierz kość. `SAVE.slots` (6 pozycji, '' = kość we wzorze), `SAVE.set` = same specjalne (najwyżej 3, `SET_MAX`). Z jednego kucia jest jedna kość.
- Kości specjalne działają w każdej grze (2.13): z karczmarzem, turniej (bot i online), online, gra we dwoje (obaj gracze mają zestaw właściciela urządzenia). Wyjątek: Pojedynek dnia (wszyscy te same rzuty). Online: zestaw idzie w `players/N/slots` pokoju (`slotsMine()`, sprawdzany `slotsOk()`), rzuty z `fairValsW` — zwykła kość losuje identycznie jak stare `fairVals`, specjalna z 16 bitów hasha według wag. Obaj gracze muszą mieć wersję ≥2.13, gdy ktoś ma kości specjalne.
- Jakość kucia (2.15): siła bonusu kości zależy od roboty: zwykła 50%, dobra 80%, mistrzowska 120% (100% = wartości z `SPECIAL`) odchylenia od zwykłej kości (`KU_PWR`, `kuW` w `k3d_trail.js`). Nieudane kucie = nic. Wygląd: kolory kości + wykończenie zależne od jakości (`forgeFace`).
- Aktualizacje (2.14): sprawdzanie nowej wersji co 2 min i po powrocie do karty; strona przeładowuje się sama od razu, a w trakcie partii, pokoju online albo kucia zaraz po ich końcu. W pokoju online gracze wysyłają `ver`; przy różnych wersjach i kościach specjalnych gra nie startuje, starszy klient sam się przeładowuje i wraca do pokoju (`sessionStorage kosci-rejoin`, poza turniejem).
- Trofea na półce w skrzyni: Mikołajki 1–3 miejsce, puchary turniejowe, Statuetka V.I.P.
- Prezent VIP od Siemowita (1000 gr, wzór „Przyjaciel karczmy”, Statuetka V.I.P.) dla nicków Piotrek i Staszko. Podgląd: `?vip=podglad`.
- „Twoja kolej!”: plansza, dźwięk, wibracja, świecący przycisk rzutu.
- Instalacja PWA: przycisk na dole wioski w przeglądarce.

## Wersja testowa (2.18)
- Link: https://groszek2013.github.io/kosci/test/ — budowana razem z grą (`build.py` → `test/index.html`), moduł `src/k3d_opp.js` dokładany TYLKO do testu.
- W teście: atrapa Firebase (`tests/fbmock3.js`), zapis w `kosci-test-save`, czas 0, bez service workera i przekierowania językowego, panel testu (surowce, rarytasy, pewny łup domyślnie włączony, wszystkie schematy, reset), grosze bez limitu, siły bez kosztu, przycisk „Łup od razu” przy przeciwniku, zwykłe wyprawy, piece i warsztat bez czasu i bez odbierania. `sw.js` omija `/test/`.
- Zawiera: 6 miejsc specjalnych z 18 przeciwnikami (partia do 1500), łupy (schemat z licznikiem pecha 15, rarytas 15%, sakiewka), 6 rarytasów, nowe przepisy kości, 12 plansz i stołów ze schematów (warsztat w chacie), dodatki przy kowadle (łój: nieudana→zwykła, boraks: zwykła→dobra, dymask: dobra→mistrzowska).
- Ikony materiałów (test): `src/k3d_icons_gi.js` z game-icons.net (paczka npm @iconify-json/game-icons 1.2.4, CC BY 3.0, podpis „Ikony: game-icons.net…” w Zapasach — musi zostać). Kafelki w Zapasach, ikony w kosztach, piecach, wyprawach i schematach.
- Wejście do gry: dołożyć 'icons_gi' i 'opp' do MODS w build.py (KTEST wtedy false, czas normalny).
- Dodane 5.12 (test): nowe grafiki plansz/stołów (beczka i tarcza jako obiekty 3D, deski bez szwów, własne okucia), wszystkie okna przebudowane (.nw-*, zoom .85, skórzane tło, ramka nad treścią), stojak na narzędzia (naprawa i żelazne/stalowe narzędzia, łup +1/+2), poprawki ekonomii (skup Kości kowala 20/40/80 gr, łatwy ×1,6, nowe wagi 12 kości ECO_W, rarytas pewny przy 5. wygranej w miejscu, naprawa droższa dla lepszych narzędzi, pojedynek kasowany na starcie partii), trudni przeciwnicy z kośćmi mistrzowskimi i +1 kością, Ruiny do 2000 pkt, Plansza zwycięzcy za wygrany turniej (przez questTick), tabliczki mapy dla podróży do przeciwnika.
- Sprawdzanie „jak w grze” (z czekaniem): zbuduj kopię `test/index.html` z `window.KTEST=0` i `window.__k` przed `if(KTEST)` (plik lokalny, nie commitować), przesuwaj czas przez `window.__trShift`.
- Raport ekonomii z symulacją: https://claude.ai/artifact/5UPBYrZA6mRFRjY3Qv1zbh

## Plany i otwarte sprawy
- Przeciwnicy na końcu wypraw, z nich schematy i rzadkie łupy.
- Prawdziwe dźwięki do kucia (czekamy na pliki od użytkownika, np. BigSoundBank).
- Do czego służy kamień — nierozstrzygnięte.
- Mecze rankingowe i sezony, limit wagi online.
- Dokument projektowy (rzemiosło, wyprawy, ranking): https://claude.ai/artifact/A17MqmQo8FVTLQiXFjkTPu
- Model kuźni: CGTrader „Blacksmith Free Set”, zdecymowany skryptami z `src/model-tools/` (oryginalnego pliku nie trzymamy w repo).
- Modele minigry stolarza (kuc/model/st/*.glb): Poly Haven, CC0 (handsaw_wood, hand_plane_no4, bench_vice_01, wooden_hammer_01, wooden_bucket_01), pobrane z kopii na GitHubie (media.githubusercontent.com, bo polyhaven.com blokuje proxy), tekstury zmniejszone `src/model-tools/ph_glb.py`. Wczytywane przez kuc/model/GLTFLoader.js (three.js r128, MIT).
