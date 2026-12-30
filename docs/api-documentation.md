# API

Dokumentacioni interaktiv gjenerohet te /docs.

| Metoda | Rruga | Përdorimi |
| --- | --- | --- |
| GET | /health | Gjendja dhe konfigurimi AI |
| GET | /search | Kërkim me q dhe status |
| POST | /sources | Import manual |
| POST | /sources/{id}/embed | Indeksim me pëlqim |
| POST | /chat | Pyetje dhe vazhdim bisede |
| GET | /conversations | Historiku |
| POST | /analyze | Analizë multipart |
| POST | /analyses/{id}/ask | Pyetje për dokumentin |
| POST | /generate | Përgatitje drafti ose raporti |
| POST, GET | /documents | Ruajtje dhe listim |
| PUT | /documents/{id} | Ruajtje versioni |
| GET | /documents/{id}/export/{fmt} | Eksport |
| GET, POST | /deadlines | Listim dhe krijim afatesh |

