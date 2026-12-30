# Asistenti AI — përdorimi dhe kufizimet

## Kërkimi në Gazetën Zyrtare

Asistenti kërkon në faqen publike të Gazetës me numrin e ligjit ose me një temë të përgjithshme të njohur nga pyetja. Dërgohet vetëm numri ose termi i përgjithshëm, pa tekstin e plotë të pyetjes. Kërkimi mund të çaktivizohet në formular. Për kërkim tjetër hapni “Kërko në Gazetën Zyrtare” dhe vendosni një temë publike. Kërkimi përdor adresën publike të rezultateve të formularit dhe merr deri në 15 rezultate nga faqja e parë. Gazeta mund të ndryshojë formatin e faqes.

Rezultatet e zbulimit shënohen të pashqyrtuara. Zgjidhni “Importo burim” për të ruajtur tekstin dhe lidhjen. Te Burimet ligjore hapni tekstin, kontrolloni numrin, nenet, versionin, ndryshimet dhe statusin aktual kundrejt Gazetës. Vetëm pas këtij kontrolli plotësoni numrin dhe versionin dhe konfirmoni shqyrtimin. Ky është deklarim manual. Për dokumentet historike ose të shfuqizuara mos përdorni shqyrtimin si version aktual.

## Përgjigjet

Kërkimi lokal përdor burime të shqyrtuara me lidhje zyrtare, numër, version dhe nen të identifikueshëm. Termat e zakonshëm në tri gjuhë lidhen me terma kërkimi në shqip. Nëse nuk gjendet burim, asistenti e deklaron mungesën. Për paqartësi mbi numrin e nenit mund të kërkojë numrin e ligjit.

Pa model AI ose pa pëlqim për të, shfaqen fragmente burimore. Me model të konfiguruar dhe pëlqim, asistenti kërkon interpretim të strukturuar. Numrat dhe lidhjet e citimeve merren nga metadata e ruajtur. Fragmentet e kthyera nga modeli kontrollohen kundrejt tekstit të burimit. Për citime të pavlefshme shfaqen vetëm fragmente. Ky kontroll nuk provon saktësinë juridike të interpretimit. Kërkohet shqyrtim profesional.

## Dokumentet dhe historiku

PDF, DOCX dhe TXT mund të bashkëngjiten në bisedë. Teksti ruhet lokalisht si analizë dhe lidhet me bisedën për pyetjet pasuese. Modeli merr deri në 12 000 karaktere të dokumentit vetëm kur jepet pëlqimi dhe ka burime ligjore të shqyrtuara. Për dokumentet e skanuara nevojitet OCR paraprak. Hiqni bashkëngjitjen për të ndalur përdorimin e saj në pyetjet pasuese.

Me “Krijo draft”, konteksti i bisedës kalon te redaktori. Ruajeni draftin para eksportit në Word ose PDF. Draftet kërkojnë shqyrtim njerëzor.

## Konfigurimi

Në .env vendosni AI_BASE_URL, AI_MODEL dhe, kur kërkohet, AI_API_KEY. EMBEDDING_MODEL është opsional. Rinisni backend-in dhe rifreskoni frontendin pas ndryshimeve. Për kërkim semantik, indeksoni burimet me pëlqimin e duhur. Mos përdorni të dhëna konfidenciale në instalimin aktual.

## Verifikimi

Testet e API-së mbulojnë importin dhe shqyrtimin, mungesën e burimeve, citime të pavlefshme, bashkëngjitjet, eksportet dhe historikun. Kërkimi publik u provua me numër ligji dhe me term tematik. Ofruesi real AI dhe PostgreSQL kërkojnë verifikim në mjedisin tuaj. Testet e modelit përdorin simulim.

## Diagnostikimi i ofruesit AI

Në instalimin e kontrolluar, `AI_BASE_URL`, `AI_MODEL` dhe `AI_API_KEY` janë bosh në skedarin `.env` në rrënjën e projektit. Kjo do të thotë se nuk mund të krijohet përgjigje reale nga modeli. Çelësi mund të jetë bosh vetëm nëse ofruesi lokal nuk kërkon autentikim.

Shembulli i mëposhtëm tregon formatin. Vendosni vlera reale nga ofruesi juaj.

```dotenv
AI_BASE_URL=https://api.openai.com/v1
AI_API_KEY=vendos-celesin-e-ofruesit-ketu
AI_MODEL=emri-i-modelit-te-disponueshem
EMBEDDING_MODEL=
```

Ndalni dhe rinisni backend-in pasi të ndryshoni `.env`. HTTP 401/403 do të thotë kredenciale të refuzuara, HTTP 404 zakonisht tregon URL ose model të gabuar, ndërsa timeout tregon problem pritjeje ose rrjeti.

Kërkesa u provua realisht përmes Next.js dhe FastAPI dhe biseda u ruajt. Interpretimi AI nuk u krijua sepse ofruesi, modeli dhe çelësi mungojnë. Testet automatike me përgjigje të simuluara kontrollojnë vetëm trajtimin e strukturës së modelit, jo lidhjen ose cilësinë e një ofruesi real.

