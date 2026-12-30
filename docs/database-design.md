# Modeli i të dhënave

| Tabela | Qëllimi |
| --- | --- |
| sources | Teksti dhe metadata e burimit, versioni, statusi dhe gjuha |
| chunks | Pjesë të burimit, lokatori dhe embedding opsional |
| conversations | Bisedat dhe gjuha |
| messages | Mesazhet dhe referencat e ruajtura |
| documents | Draftet dhe raportet |
| revisions | Kopje të dokumentit pas ruajtjes |
| deadlines | Afatet e futura manualisht dhe historiku |
| analyses | Teksti i nxjerrë dhe rezultati i analizës |
| feedback | Vlerësimi i mesazheve |

Çelësat e jashtëm lidhin pjesët me burimet, mesazhet me bisedat dhe versionet me dokumentet. API heq varësitë përkatëse kur fshihet një element. Skema fillestare ndodhet te backend/migrations/versions. Nuk ka model përdoruesish ose ndarje sipas llogarisë në këtë version.

