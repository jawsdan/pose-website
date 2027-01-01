# Pose

Mobilapp i nettleseren: velg en pose, få den som gjennomsiktig mal over kameraet, og ta bildet.

Ren HTML, CSS og JavaScript uten byggesteg.

    python3 -m http.server 8000

Åpne http://localhost:8000. På mobil krever kameraet en https-adresse.

- `js/poses.js`: posebiblioteket (ledd, tips, bakgrunner)
- `js/figure.js`: tegner eksempelbilde og mal fra leddene
- `js/camera.js`: kamera, mal, selvutløser, lagring
- `js/store.js`: egne poser, lagret bare på enheten
