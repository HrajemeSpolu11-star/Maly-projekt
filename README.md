# HLÍNA — zemní laboratoř (0.1.0)

První technický prototyp relaxační hry: rovný 3D terén, kopání, omezená kapacita lopaty, vysypání a gravitační sesuv. Bez úkolů a dalších herních systémů.

## Spuštění
Otevřete index.html v moderním prohlížeči. Nepoužívá CDN, externí knihovny, build ani server. Lokální HTTP: python -m http.server 8000. Cloudflare může hostovat statické soubory z main.

## Ovládání
Kliknutí/dotyk nabírá nebo vysypává zeminu podle režimu. Tažení otáčí kamerou, kolečko/tlačítka mění zoom. 1 = kopat, 2 = vysypat. Obnovit vyžaduje potvrzení.

## Model
48 × 32 × 48 = 73 728 adresovatelných buněk; hrana 7,5 cm; plocha 3,6 × 3,6 m, 12 vrstev zeminy (0,9 m), neodstranitelný podklad. Buňka = 0,421875 l, lopata 24 buněk = 10,125 l. Materiály: vzduch, pevná hlína, tráva, volná hlína, podklad. Kopání odstraňuje odkryté buňky a převádí jejich objem do lopaty. Vysypání vloží pouze do prázdných buněk a odečte přesně vložené množství; případný zbytek zůstává v lopatě. Gravitační krok přesouvá volné buňky dolů nebo šikmo dolů; hranice světa je uzavřená pro sesuv. Zhutněná zemina zůstává stabilní. Bilance buněk zeminy + obsah lopaty = 27 648. Tráva se mění na volnou hlínu; model nerozlišuje hustotu ani zhutnění po vysypání.
Vykreslení: vlastní WebGL 1 nebo náhradní Canvas 2D s projekcí skutečných 3D buněk, exponované stěny buněk, ortografická otočná kamera, barevné zrnění. Lopata je animovaná SVG vrstva, ne fyzikální pevné těleso. Výběr místa využívá vzorkovaný paprsek kamery. Model je objemový, nikoli výšková mapa; kopání je omezené dostupností pohledu a objemem lopaty. Hrany jsou voxelové, simulace není geotechnicky kalibrovaná.

## Ověření
Před commitem byl spuštěn přímo model createWorld: odstranění buňky, kapacita, bilance objemu, odmítnutí prázdné buňky, vysypání, gravitační pohyb (53 přesunů po prvním vysypání), 200 cyklů kopání/vysypání s kontrolou objemu, ochrana podkladu a reset. Všechny aserce prošly. Skutečné vykreslení a dotyk na fyzickém telefonu nebyly ověřeny.
Opakovatelné testy: node test.mjs.

## Inspirace
- https://github.com/MaxBittker/sandspiel — buněčný model sypkých materiálů.
- https://github.com/danielfvm/VoxelWorld — objemové buňky a WebGL.
- https://github.com/SamG-Coder/SandDune — povrchový transport materiálu (odlišný model).
Žádný jejich kód nebyl převzat; vlastní implementace inspirovaná principy.

## Další etapa, až po ověření
Zjemnění vykreslení, plynulost na Androidu, přirozenější sesuv a soudržnost, skutečná 3D lopata a kamera z pohledu hráče. Zatím žádné další herní systémy.

## Nasazení a dodatečné ověření
Cloudflare Worker `maly-projekt`: https://maly-projekt.hernipuls.workers.dev/ — nasazen statický index.html z main přes API. Automatická synchronizace GitHub–Cloudflare zatím není nastavena. Prohlížeč Cloudflare nemá WebGL, proto byla doplněna Canvas projekce. Po opětovném nasazení byl v prohlížeči ověřen výběr skutečné buňky [25,12,25], nabrání 24 buněk (10,125 l), vysypání všech 24 na jiné místo a 100% bilance zeminy. UI potvrdilo vysypání a nezobrazilo chybu. Test využil volání herní akce a tlačítka režimu; fyzické dotykové ovládání ani plynulost na Androidu zatím nebyly ověřeny. WebGL větev nebyla ověřena na skutečném GPU.


## Verze 0.2.0 — jemnější objemová zemina a grafika (18. 12. 2026)

Aktuální verze nahrazuje výše popsané parametry 0.1.0; předchozí text zůstává jako historie.
- Simulační mřížka 72 × 48 × 72 = 248 832 buněk, hrana 5 cm, 18 vrstev hlíny, 3,6 × 3,6 m, hloubka 90 cm. 93 312 buněk zeminy = 11 664 l; lopata 80 buněk = 10 l. Objem terénu + lopaty se nemění.
- Kopání využívá prostorový tvar záběru a odkryté buňky, volná zemina padá a sesouvá se v osmi směrech, diagonální pohyb respektuje boční překážky. Lokální model opory stěn umožňuje odtrhnutí nepodepřených částí. Suchá, kyprá, vlhká zemina mají odlišné heuristiky soudržnosti a sesuvu, vlhkost je globální parametr, nikoli simulace vody.
- Povrchová síť inspirovaná Surface Nets: průměr průsečíků na hranách buněk, spojité trojúhelníky, normály z lokálního rozložení materiálu. Hladší vzhled bez kreslení samostatných kostek. Objemová bilance se týká simulačních buněk, nikoli přesného integrálu vyhlazené sítě. Výběr místa stále vzorkuje objemový paprsek. Vizuální síť se regeneruje při změnách, prázdné vrstvy nad terénem se vynechávají.
- Procedurální barevná variace, vrstvy hlíny, lokální stínování, barevná reakce na vlhkost, jemné zrnění ve WebGL, měkký stín pod terénem v náhradním Canvas rendereru. Upravené výchozí přiblížení. SVG lopata s kovovým a dřevěným vzhledem se animuje u místa zásahu; částečky hlíny s gravitací jsou vizuální efekty, ne druhý fyzikální model. Lopata není fyzikální těleso s kolizemi.
- Nadále bez externích knihoven, placeného API nebo GitHub Actions. Cloudflare přímé nasazení statických souborů z main, automatická synchronizace zatím není nastavena.

### Zdroje inspirace (bez převzetí zdrojového kódu)
- https://github.com/mikolalysenko/isosurface — povrchová síť a další metody polygonizace.
- https://github.com/MaxBittker/sandspiel — buněčná simulace sypkých materiálů.
- https://github.com/bonsairobo/fast-surface-nets-rs — princip aproximace povrchu.

### Ověření
Před grafickým doladěním prošly 240 cyklů kopání/vysypání napříč třemi režimy vlhkosti, kontrola kapacity, objemu, ochrana podkladu, reset, sesuv (205 přesunů v prvním testu). Počáteční síť: 15 842 vrcholů, 31 680 trojúhelníků, každá neorientovaná hrana sdílena právě dvěma trojúhelníky; po editaci 31 960 trojúhelníků. Test.mjs byl upraven pro nový model. Po nasazení ověřeny v Cloudflare Browser Rendering kopání a vysypání 80 buněk na ploše 900 × 700; po finálním grafickém doladění zopakováno na viewportu 390 × 844: 80 buněk nabráno, 0 zbývá v lopatě, bilance 100 %, 32 056 trojúhelníků, všechny souřadnice konečné, bez hlášené chyby. Zobrazení desktopu před doladěním bylo zkontrolováno snímkem. Testy prohlížeče volaly herní akce a tlačítko režimu, nikoli skutečné dotykové gesto. WebGL na fyzickém GPU, rychlost na Androidu, skutečná mechanika lopaty, realistická geotechnická kalibrace a fotorealistický materiál nejsou ověřené/hotové. 
Žádné nové herní systémy mimo zeminu a její ovládání nebyly přidány.


## Verze 0.3.0 — skutečně padající zemina, prostorová lopata a detaily povrchu

- Přenos materiálu už nezapisuje volnou hlínu okamžitě do hromady. Vysypání převádí obsah lopaty na stav 5 (zemina v pohybu), který je součástí objemového pole. Každá buňka padá po krocích, respektuje obsazení buněk, při dopadu přechází do stavu volné zeminy a následně podléhá sesuvu. Invariant: počet všech nerockových obsazených buněk (včetně padajících) + náklad lopaty = 93 312. Při nedostatku prostoru zbytek zůstává v lopatě. Vizuální prach zůstává dekorativním efektem.
- Kopání má orientovaný prostorový záběr podle pohledu kamery. Po záběru proběhne šestisměrná kontrola spojení s podložím, která převádí zcela odtržené části do volného materiálu. Lokální opora, osmi směrový sesuv a tři heuristiky vlhkosti zůstávají. Nejde o výpočet napětí reálné půdy.
- Přesný průchod paprsku mřížkou (DDA s průnikem ohraničujícího objemu), bez vzorkování v pravidelných vzdálenostech; létající buňky nejsou cílem kopání. Ukazatel přibližného záběru sleduje povrch a respektuje hranice plochy.
- Animovaná lopata tvořená prostorovými polygony ve světových souřadnicích: kovová čepel, násada, úchop, náklad, pohyb při kopání a vysypání. Vykresluje se přes Canvas overlay, nikoli jako rigid-body s kolizemi nebo plnohodnotným depth testem vůči zemině. V klidu zůstává SVG nástroj s opravenou kresbou násady. Ukazatel obsahu lopaty a objemu materiálu v pohybu.
- Drobné trsy trávy a hrudky na povrchu jsou deterministické, připojené k aktuálnímu materiálu buněk a mizí při jejich odtěžení. Jde o vizuální mikrogeometrii, nikoli další nezapočtený objem.
- Fyzika aktivuje pouze dotčený prostor a jeho okolí; změna globální vlhkosti aktivuje celý prostor. Revizní čítač rozlišuje přesuny padajících buněk od změny skutečného povrchu, aby se kvůli každému kroku pádu zbytečně nepřepočítávala síť. Odtržení stále vyžaduje průchod propojenou zeminou. Přepočet sítě není ještě po blocích ani ve Web Workeru.
- Stále bez nových závislostí, účtů, úkolů či GitHub Actions. Cloudflare přímo aktualizován z main; automatická synchronizace není nastavena.

### Ověření 0.3.0
Před grafickými úpravami prošlo 120 zátěžových cyklů při třech nastaveních vlhkosti, kontrola průchodu paprsku, kapacity, objemu ve vzduchu a během dopadu, usazení a podklad; první test měl 433 přesunů. Test.mjs byl rozšířen o tyto invarianty. Konečný kód nasazen na https://maly-projekt.hernipuls.workers.dev/; v Cloudflare Browser Rendering na viewportu 390 × 844 ověřen záběr, vykreslení ukazatele a lopaty, vysypání 80 objemových buněk (10 l), přechod všech 80 buněk do pohybu, 435 simulačních změn, následně 0 buněk v pohybu a 0 v lopatě, 100 % bilance, 35 628 vykreslovaných trojúhelníků včetně mikrogeometrie, bez hlášené chyby. Snímek desktopu před posledním grafickým doladěním potvrdil samostatnou jámu a hromádku. Test v prohlížeči využívá volání herních akcí; nejde o měření FPS ani test skutečných dotykových gest. Výkon a WebGL na fyzickém telefonu, přesnost geotechnického modelu, kolize plnohodnotné 3D lopaty a fotorealismus nejsou ověřeny ani deklarovány jako dokončené.


## Verze 0.4.0 — postupné vysypávání, místní vlhkost, hmotnost a zhutnění

Oprava uživatelského hlášení: při vysypávání se objevovala pravidelná řada koleček. Příčina: předchozí model vytvořil celou sadu létajících buněk současně v pravidelných sloupcích a zobrazil je jako elipsy. Nyní se obsah převádí do fronty v lopatě, uvolňuje nejvýše sedm buněk za fyzikální krok s různou výškou a pořadím. Každá padající buňka má vlastní identitu, předchozí výšku a skutečnou hmotnost/vodu; vykreslení interpoluje pohyb, používá nepravidelný rotující polygon a kontroluje zakrytí terénem. Dekorativní prach při vysypání byl odstraněn, prach při kopání není kruhový. Zbytek, který nelze vysypat, se vrací do lopaty. Při probíhajícím vysypávání nelze zahájit další operaci.
- Každá půdní buňka eviduje suchou hmotnost v gramech a obsah vody v gramech. Výchozí vrstvy mají 145, 165 nebo 190 g na 0,125 l, tedy přibližně 1,16–1,52 kg/l suché objemové hustoty. Kopání, pád a sesuv přenášejí obě veličiny. Celkem 15 785,28 kg suché půdy v počátečním modelu; hmotnost je invariant bez ohledu na zhutnění.
- Vlhkost: volba suchá/kyprá/vlhká nastavuje štětec na 2/10/20 % vody vzhledem k suché hmotnosti. Změna se aplikuje na lokální oblast po kliknutí v režimu Vlhkost; čtyři vrstvy v okruhu pěti buněk. Záměrné přidání/odebrání vody eviduje waterDelta. Vlhkost ovlivňuje lokální soudržnost, sesuv a odstín. Nejde o simulaci proudění ani vsakování vody.
- Utužit: prázdnou lopatou se přerozdělí hmotnost a voda tří sousedních buněk ve sloupci do menšího počtu buněk s limitem 235 g/buňku (1,88 kg/l). Zhutnění sníží objem obsazených buněk; zbytková částečně naplněná buňka se stále vykresluje jako celá. Hutná hlína je samostatný materiál se zvýšenou soudržností, lze ji opět vykopat. Suché oslabené stěny se mohou drolit i v případě, že mají pod sebou oporu. Model není kalibrován proti geotechnickým měřením.
- Vizuální čepel se při kopání a utužování kontroluje proti obsazeným buňkám v několika bodech a její poloha se koriguje, aby neprocházela pevnou zeminou. Skutečné odebrání materiálu používá orientovaný prostorový záběr a ochranu podloží, nikoli kontinuální rigid-body dynamiku nebo fyzikální model síly obsluhy. Nejde o úplnou kolizní fyziku lopaty.
- Shader rozšířen o jemnější zrnění, kamínkové a kořenové variace; barvy sítě závisejí na lokální vlhkosti a zhutnění. Canvas fallback používá barevné variace a mikrogeometrii. Zvuk je syntetizován pomocí Web Audio API pro kopání, sypání a utužení; vypnutý ve výchozím stavu, zapíná se tlačítkem. Žádné externí soubory ani placené služby. Ovládání 1 kopat, 2 vysypat, 3 utužit, 4 vlhkost.
- Aktualizovány test.mjs, informace o hustotě, vlhkosti, obsahu lopaty a oddělené množství ve vzduchu. Automatické GitHub–Cloudflare nasazení stále není nastaveno; nasazeno přímo z main přes API bez GitHub Actions.

### Ověření a limity 0.4.0
Před grafickými úpravami prošlo 32 cyklů kopání/vysypávání, bilance vody a hmotnosti, kapacita, podklad, místní vlhkost a zhutnění. Finální verze nasazena na https://maly-projekt.hernipuls.workers.dev/ a znovu ověřena přes Cloudflare Browser Rendering při 390 × 844: 80 buněk do fronty, maximálně 33 současně ve vzduchu, 443 simulačních změn, 0 zbývajících v letu, 324 buněk s upravenou vlhkostí, zhutnění 37 buněk (4,625 l), zachování 15 785,28 kg suché půdy i bilance vody, 35 668 vykreslovaných trojúhelníků, dalších 32 zátěžových cyklů finálního modelu bez ztráty hmotnosti či vody. Browser Rendering podporuje AudioContext, kvalita zvuku poslechem ověřena nebyla. Kontrolní snímek během vysypávání potvrdil prostorovou lopatu a nepřítomnost původní řady elips v daném snímku. Testy probíhaly v Canvas fallbacku a volaly herní akce programově; fyzický Android, WebGL na GPU, FPS, fotorealismus a úplné fyzikální kolize nadále neověřeny nebo neimplementovány. Přechodné chyby při automatickém patchování nezapsaly žádné změny; finální integrace prošla výše uvedenými kontrolami.


## Verze 0.4.1 — oprava vysypávání a výkonu

Uživatel nahlásil, že se při vysypávání stále objevují kolečka a výkon na jeho zařízení klesá přibližně na 3 FPS. Před opravou test Cloudflare Browser Rendering při 390 × 844 zjistil 276,4 ms pro synchronní přepočet sítě, 136,2 ms pro vykreslení a průměrný odstup animation frame 121,96 ms během kopání a vysypávání (cca 8,2 FPS v tomto prostředí).
- Místo samostatných kulatých či téměř kulatých značek se padající materiál vizualizuje souvislými nepravidelnými pásy podle aktuálních skutečných buněk ve vzduchu. Samostatné části mají protáhlý obrys; zaměřovač v režimu vysypávání je křížek, nikoli kruh. Kruhové dekorace na lopatě nahrazeny nepravidelnými tvary. Simulace pohybu, hmotnost, voda, kapacita a zhutňování zůstaly zachovány.
- Výpočet povrchu přesunut do samostatného Web Workeru (při nedostupnosti synchronní fallback). Přenos snapshotu používá přenositelné ArrayBuffer; hlavní vlákno přijímá hotovou síť. Jedna aktivní úloha, následné změny se sdruží; reset zahazuje staré výsledky pomocí generace. Revize přijatého povrchu se kontroluje.
- Canvas slučuje koplanární pravidelné plošky stejné kategorie materiálu v blocích nejvýše 8 × 8, zachovává nepravidelný povrch výkopu. Vynechána drobná dekorativní mikrogeometrie v Canvas; WebGL má zjednodušené trsy trávy. Ošetřeny švy mezi plochami. Canvas běží s DPR nejvýše 1, WebGL nejvýše 1,5; odstraněno rozmazávání pozadí ovládacího panelu. Výpočet konektivity půdy znovu využívá typovaná pole, aktualizace statistik při simulaci omezeny. Přidán ukazatel FPS a typu rendereru.
- Nasazeno přímo z main přes Cloudflare API, bez GitHub Actions. Finální test při 390 × 844: Worker aktivní, geometrie 87,2 ms na vedlejším vlákně, vykreslení 5,1 ms, 2 830 počátečních Canvas ploch, po změně 3 466 ploch oproti 31 992 zdrojovým trojúhelníkům, 151 animation frame intervalů za cca 2,5 s s průměrem 16,67 ms a maximem 16,8 ms (cca 60 FPS), všechna hlína dopadla, žádná v lopatě čekající na vysypání, hmotnost 100 %, aplikovaná revize 172 odpovídá revizi světa 172. Snímek během vysypávání ukázal novou podobu bez pravidelné řady koleček. Výkon je měřen ve vzdáleném testovacím prohlížeči Canvas, nikoli na fyzickém telefonu uživatele; nelze garantovat 60 FPS na každém zařízení. Slučování ploch a omezení mikrogeometrie jsou vědomým kompromisem pro výkon. WebGL na fyzickém GPU nebyl tímto testem ověřen.
