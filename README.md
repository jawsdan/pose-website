# Pose

Mobilapp i nettleseren: velg en pose, få den som gjennomsiktig mal over kameraet, og ta bildet.

Ren HTML, CSS og JavaScript uten byggesteg.

    python3 -m http.server 8000

Åpne http://localhost:8000. På mobil krever kameraet en https-adresse.

- `js/poses.js`: posebiblioteket (navn, kategori, tips)
- `poses/`: bildene, `-dukke.webp` eller `-scene.webp` (med bakgrunn) til biblioteket og `.webp` med hvit kant til malen
- `js/camera.js`: kamera, mal, selvutløser, lagring
- `js/store.js`: egne poser, galleri, favoritter og bruk, lagret bare på enheten
