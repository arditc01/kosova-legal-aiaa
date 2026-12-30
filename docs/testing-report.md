# Raporti i testimit

Data e ekzekutimit 24 dhjetor 2026. Mjedisi Windows, Python 3.12, Node.js 24. Testet e API-së përdorën SQLite në memorie dhe materiale sintetike.

| Rast | Pritshmëria | Rezultati aktual | Gjendja |
| --- | --- | --- | --- |
| Gjendja dhe biblioteka | API përgjigjet, biblioteka bosh | Përputhet | Kaloi |
| Importi dhe kërkimi | Gjetje e pjesës me nen dhe fshirje | Përputhet | Kaloi |
| Pyetje në SQ, EN, SR | Bisedë lokale dhe historik | Tri raste kaluan | Kaloi |
| Referencat | Pranohen vetëm ID të gjetura | ID e panjohur refuzohet | Kaloi |
| Gjenerimi dhe redaktimi | Draft, version i ri | Dy versione u ruajtën | Kaloi |
| DOCX | Skedar i lexueshëm me shkronja shqipe | U hap me python-docx | Kaloi |
| PDF | Skedar i lexueshëm me shkronja shqipe | U lexua me pypdf | Kaloi |
| TXT | Përmbajtje UTF-8 | U verifikuan karaktere serbe | Kaloi |
| Analiza TXT | Tekst dhe datë | Përputhet | Kaloi |
| Analiza DOCX/PDF | Nxjerrje teksti | Të dy formatet u lexuan | Kaloi |
| Pyetje për dokument | Kthim lokal i tekstit përkatës | Përputhet | Kaloi |
| Afatet | Krijim, ndryshim, historik, fshirje | Përputhet | Kaloi |
| Raporti dhe kontrata | Seksione sipas modelit | Përputhet | Kaloi |
| RAG me ofrues të simuluar | Referencë e lidhur me pjesën | Përputhet me simulimin | Kaloi |
| Përkthimet e navigimit | Etiketa në tri gjuhë | Dy teste Node kaluan | Kaloi |
| Ndërtimi frontend | Kompilim dhe kontroll TypeScript | Next.js build përfundoi | Kaloi |
| Migrimi | Alembic upgrade dhe current | SQLite arriti head | Kaloi |
| Pamja e panelit | Paneli dhe lidhja me API | U panë në shfletues | Kaloi |

Komandat e ekzekutuara `python -m pytest -q` dhanë 12 passed dhe një paralajmërim për TestClient. `npm test` dha 2 passed. `npm run build` përfundoi me sukses. Në kontrollin vizual u gjet dhe u korrigjua mospërputhja e datës gjatë hidratimit.

## Nuk u verifikuan

- PostgreSQL/pgvector dhe Docker Compose, sepse Docker nuk ishte i disponueshëm në mjedisin e testimit.
- Ofrues real AI, embeddings dhe cilësia e përgjigjeve në tri gjuhë.
- Raste reale të ligjeve të shfuqizuara ose afateve ligjore.
- Autentikimi dhe ndarja e përdoruesve, të cilat mungojnë në këtë version.
- OCR, njoftimet në sfond dhe testimi i plotë vizual në pajisje të ndryshme.

Testi me burim sintetik përdor vetëm një model të simuluar. Ai nuk provon saktësinë juridike të një përgjigjeje reale.

