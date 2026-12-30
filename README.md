# KOSOVA LEGAL AI

Hapësirë lokale për informim ligjor, kërkim në burime të importuara dhe përgatitje dokumentesh. Ndërfaqja është në shqip, anglisht dhe serbisht. Ky version është një aplikacion zhvillimor për një përdorues. Nuk është gati për publikim ose përdorim institucional.

## Çfarë përfshin

- Panel me dokumente, burime dhe afate.
- Biseda të ruajtura, kërkim në burime dhe referenca të lidhura me pjesët e importuara.
- Import manual të tekstit ligjor me metadata dhe identifikim të neneve kur titujt njihen.
- Analizë PDF, DOCX dhe TXT, pyetje pasuese dhe historik analizash.
- Gjenerator draftesh e raportesh, redaktim, versione dhe eksporte DOCX, PDF, TXT.
- Afate të futura nga përdoruesi, kalendar dhe historik ndryshimesh.
- Qendër temash ligjore që kërkon në bibliotekën e importuar.
- Konfigurim opsional për një ofrues të përputhshëm me OpenAI API, përfshirë Ollama me endpoint të përputhshëm.

Pa ofrues AI, biseda shfaq vetëm rezultate të kërkimit dhe shënon mënyrën lokale. Analiza lokale nxjerr tekst dhe data, ndërsa gjeneratori përdor modele me vende bosh. Biblioteka nis bosh. Nuk përmban ligje të sajuara.

## Windows 11, nisje lokale

Kërkohen Python 3.12 dhe Node.js 24. Hapni PowerShell në rrënjën e projektit.

```powershell
Set-Location C:\Users\Admin\Desktop\KOSOVA-LEGAL-AI
python -m venv .venv
& .\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
Copy-Item .env.example .env
Set-Location frontend
npm.cmd ci
Set-Location ..
```

Në terminalin e parë nisni databazën dhe API-në.

```powershell
Set-Location C:\Users\Admin\Desktop\KOSOVA-LEGAL-AI\backend
& ..\.venv\Scripts\python.exe -m alembic upgrade head
& ..\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

Në terminalin e dytë nisni frontendin.

```powershell
Set-Location C:\Users\Admin\Desktop\KOSOVA-LEGAL-AI\frontend
npm.cmd run dev -- --hostname 127.0.0.1 --port 3000
```

Hapni http://127.0.0.1:3000. API dokumentohet te http://127.0.0.1:8000/docs. SQLite krijohet në dosjen backend kur përdoret konfigurimi standard. Për të ndalur proceset përdorni Ctrl+C.

## Docker Compose

Kërkohet Docker Desktop me Compose. Kopjoni .env.example në .env dhe vendosni POSTGRES_PASSWORD për databazën. Për këtë konfigurim zhvillimor përdorni një vlerë që mund të përdoret në URL pa kodim shtesë.

```powershell
Copy-Item .env.example .env
notepad .env
docker compose up --build -d
docker compose logs -f
```

Hapni http://127.0.0.1:3000. Për ndalim përdorni `docker compose down`. Vëllimi i databazës ruhet. Mos e fshini vëllimin nëse përmban të dhëna që duhen ruajtur. Docker dhe PostgreSQL kërkojnë verifikim në mjedisin tuaj.

## Konfigurimi AI

Në .env vendosni AI_BASE_URL, AI_MODEL dhe, kur ofruesi e kërkon, AI_API_KEY. URL-ja duhet të jetë baza e API-së së përputhshme, për shembull `http://localhost:11434/v1` për një instalim lokal Ollama. EMBEDDING_MODEL është opsional dhe kërkon endpoint /embeddings. Rinisni backend-in pas ndryshimeve. Me Docker, localhost brenda kontejnerit i referohet vetë kontejnerit. Për një ofrues në hostin Windows mund të nevojitet host.docker.internal.

Dërgimi i pyetjeve, tekstit të dokumentit ose tekstit për indeksim te ofruesi kërkon zgjedhjen e kutisë së pëlqimit në ndërfaqe. Kontrolloni ofruesin dhe kushtet e përpunimit para se të përdorni materiale reale. Mos vendosni çelësa në frontend ose në skedarë të ndjekur nga Git.

## Burimet ligjore

Portali kryesor është [Gazeta Zyrtare](https://gzk.rks-gov.net/). [Lawdata](https://lawdata.rks-gov.net/sq) ofrohet si lidhje shtesë. Gjatë kontrollit të projektit Gazeta u hap nga mjeti i kërkimit, ndërsa Lawdata nuk u hap. Nuk u verifikua një API publike për import automatik.

Te Burimet ligjore shtoni titullin, numrin, lidhjen, versionin dhe tekstin origjinal. Datat janë opsionale. Zgjidhni statusin e shqyrtuar vetëm pasi një person kompetent të ketë kontrolluar burimin dhe versionin. Shënimi është deklarim manual. Për kërkim semantik konfiguroni modelin e embeddings, jepni pëlqimin dhe indeksujte burimin. Ndryshimet në ligj duhen importuar si versione të veçanta. Mbani origjinalin në arkivin tuaj.

## Testet

```powershell
Set-Location backend
& ..\.venv\Scripts\python.exe -m pytest -q
Set-Location ../frontend
npm.cmd test
npm.cmd run build
```

Shihni docs/testing-report.md për rezultatet e ekzekutuara dhe kufizimet.

## Kufizime

Ky version nuk përfshin llogari, role, autentikim ose ndarje të të dhënave sipas përdoruesit. Të gjitha të dhënat janë të hapura për proceset që kanë qasje në API lokale. Mos e ekspozoni në internet dhe mos përdorni të dhëna konfidenciale. Dokumentet ruhen si tekst në databazë. OCR për skanime duhet bërë paraprakisht. Referencat kontrollohen për përkatësi me pjesët e gjetura, ndërsa saktësia e pretendimeve dhe statusi aktual i ligjit kërkojnë shqyrtim njerëzor. Afatet janë kujtesa të futura manualisht dhe nuk llogariten si afate ligjore. Nuk ka njoftime në sfond.

Dokumentacioni i projektit gjendet në docs/.


## Përditësimi i Asistentit AI

Asistenti kërkon në Gazetën Zyrtare sipas temës ose numrit të ligjit. Rezultatet e importuara kërkojnë shqyrtim manual para përdorimit në përgjigje. Shihni [udhëzuesin e asistentit](docs/assistant-ai.md) për rrjedhën, konfigurimin dhe kufizimet.

