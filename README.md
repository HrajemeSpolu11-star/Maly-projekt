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
