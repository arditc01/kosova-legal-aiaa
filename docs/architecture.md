# Arkitektura

Frontend Next.js 16, React, TypeScript, Tailwind CSS dhe komponentë në stilin shadcn/ui paraqesin hapësirën e punës. Kërkesat kalojnë përmes një rishkrimi të Next.js te API FastAPI. Pydantic përpunon formatet hyrëse. SQLAlchemy lidh API-në me SQLite në zhvillim ose PostgreSQL me pgvector në Compose. Alembic menaxhon skemën.

## Rrjedha e bisedës

1. API merr pyetjen dhe historikun e bisedës.
2. Kërkimi rendit pjesët sipas përputhjes leksikore. PostgreSQL përdor kërkim tekstual dhe mund të rendisë vektorët me pgvector.
3. Me pëlqim dhe model embeddings të konfiguruar, kërkimi përdor edhe ngjashmërinë semantike.
4. Vetëm burimet jo-demonstrative të shënuara si të shqyrtuara përdoren për përgjigje AI.
5. Modeli merr kontekstin dhe udhëzimin për gjuhën. Referencat [Snumër] krahasohen me pjesët e gjetura.
6. Pa burime të mjaftueshme ose pa model, sistemi shfaq kufizimin dhe pjesët për shqyrtim.

Kontrolli i referencave nuk vërteton nëse çdo pohim mbështetet plotësisht nga neni. Kërkohet vlerësim profesional.

## Dokumentet

PDF dhe DOCX nxirren në tekst. TXT lexohet si UTF-8. Analiza ruan tekstin dhe rezultatin në databazë. Pëlqimi përcakton nëse teksti dërgohet te modeli. Eksporti Word përdor python-docx, ndërsa PDF përdor ReportLab dhe font Unicode. Versioni i ruajtur eksportohet pas ruajtjes së ndryshimeve.

## Burimet

Importi manual ruan tekstin, metadata dhe datën e importit. Titujt Neni, Article dhe Član përdoren për ndarjen në nene kur njihen. Pjesët e gjata ndahen më tej. Burimet pa shënim të shqyrtimit mbeten të paverifikuara. Përditësimet importohen si burime me identifikues versioni të veçantë.

