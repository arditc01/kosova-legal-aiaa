# Raport për pronarin e projektit

## 1. Çfarë është ndërtuar

KOSOVA LEGAL AI është një hapësirë zhvillimore për një përdorues, me frontend, API dhe databazë. Biblioteka ligjore nis bosh dhe plotësohet me import manual.

## 2. Modulet funksionale

1. Asistenti ruan bisedat, gjen pjesë burimore dhe lidhet me një model të konfiguruar.
2. Kërkimi gjen tekst në burime të importuara.
3. Analiza nxjerr tekst nga PDF, DOCX dhe TXT dhe lejon pyetje pasuese.
4. Raportet krijohen si drafte të redaktueshme.
5. Afatet menaxhohen manualisht në kalendar.
6. Gjeneratori përgatit modele dokumentesh dhe ruan versione.
7. Qendra e njohurive lidh temat me kërkimin.
8. Menaxhimi lokal i burimeve lejon import dhe indeksim. Paneli shumëpërdorues i administratorit mbetet i papërfunduar.

## 3. Teknologjitë

Next.js, React, TypeScript, Tailwind CSS, komponentë në stilin shadcn/ui, FastAPI, Pydantic, SQLAlchemy, Alembic, SQLite, PostgreSQL/pgvector, python-docx dhe ReportLab.

## 4. Arkitektura

Shfletuesi komunikon me Next.js. Next.js përcjell kërkesat te FastAPI. Backend-i ruan të dhënat përmes SQLAlchemy. SQLite përdoret në nisjen lokale dhe Compose parashikon PostgreSQL.

## 5. Chatbot-i

Pyetja dhe historiku kalojnë te backend-i. Me burime të shqyrtuara dhe model të konfiguruar, modeli gjeneron përgjigje me referenca. Pa këto kushte shfaqen rezultatet lokale ose kufizimi.

## 6. RAG

Teksti ndahet në pjesë, kërkohet përputhja leksikore dhe, kur konfigurohet e pranohet, ngjashmëria semantike. ID-të e referencave kontrollohen kundrejt pjesëve të gjetura.

## 7. Burimet ligjore

Importi ruan tekst, lidhje, numër, version, datat dhe statusin. Shqyrtimi bëhet nga njeriu. Nuk ka sinkronizim automatik me Gazetën Zyrtare.

## 8. Databaza

Tabelat mbajnë burime, pjesë, biseda, mesazhe, dokumente, versione, analiza, afate dhe feedback. Alembic menaxhon migrimet.

## 9. Analiza

PDF dhe DOCX shndërrohen në tekst. Mënyra lokale nxjerr një fragment dhe data. Me pëlqim dhe model të konfiguruar mund të kërkohet analizë më e gjerë.

## 10. Word dhe PDF

python-docx krijon DOCX. ReportLab krijon PDF me font Unicode dhe numra faqesh. TXT përdor UTF-8.

## 11. Privatësia dhe kufijtë

Ky instalim është lokal. Llogaritë, rolet dhe izolimi sipas përdoruesit mungojnë. Mos përdorni të dhëna konfidenciale dhe mos e publikoni.

## 12–13. Testet

12 raste backend dhe 2 teste të përkthimit kaluan. Ndërtimi Next.js dhe migrimi SQLite përfunduan. Shihni testing-report.md për rezultatet dhe rastet e paverifikuara.

## 14. Problemet e mbetura

Docker/PostgreSQL nuk u ekzekutuan. Nuk u testua një model real. OCR kërkon përpunim paraprak. Njoftimet në sfond dhe administrimi i plotë mungojnë.

## 15–16. Instalimi dhe nisja

Në PowerShell nga rrënja e projektit

```powershell
python -m venv .venv
& .\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
Copy-Item .env.example .env
Set-Location frontend
npm.cmd ci
Set-Location ../backend
& ..\.venv\Scripts\python.exe -m alembic upgrade head
& ..\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Në terminal tjetër

```powershell
Set-Location C:\Users\Admin\Desktop\KOSOVA-LEGAL-AI\frontend
npm.cmd run dev -- --hostname 127.0.0.1 --port 3000
```

Hapni http://127.0.0.1:3000.

## 17. Ofruesi AI

Vendosni AI_BASE_URL, AI_MODEL dhe, sipas ofruesit, AI_API_KEY në .env. EMBEDDING_MODEL është opsional. Rinisni backend-in. Për Ollama mund të përdoret baza lokale e përputhshme me API-në OpenAI.

## 18. Kufizimet

Referencat kontrollohen për identifikues, ndërsa vërtetësia e pohimeve kërkon shqyrtim. Statusi i burimeve është deklarim manual. Afatet nuk llogariten nga ligji.

## 19. Zhvillimi i ardhshëm

Prioritet kanë burimet e shqyrtuara nga juristët, vlerësimi i modelit në tri gjuhë, OCR, njoftimet dhe një version shumëpërdorues i verifikuar. Matni performancën me koleksione reale përpara përdorimit institucional.

