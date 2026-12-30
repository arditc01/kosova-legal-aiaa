import os
os.environ["DATABASE_URL"]="sqlite://"
os.environ["AI_BASE_URL"]=""
os.environ["AI_MODEL"]=""
os.environ["EMBEDDING_MODEL"]=""
from io import BytesIO
from datetime import date
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool
from docx import Document as Word
from pypdf import PdfReader
from app.main import app, db, Base, ai, official

@pytest.fixture
def client(monkeypatch):
    monkeypatch.setattr(official,"search",lambda term: [])
    engine=create_engine("sqlite://",connect_args={"check_same_thread":False},poolclass=StaticPool)
    Base.metadata.create_all(engine)
    factory=sessionmaker(bind=engine,expire_on_commit=False)
    def session():
        with factory() as s: yield s
    app.dependency_overrides[db]=session
    with TestClient(app) as c: yield c
    app.dependency_overrides.clear()
    engine.dispose()

def test_health_and_empty_library(client):
    assert client.get("/health").json()["status"]=="ok"
    assert client.get("/search").json()==[]

def test_import_search_and_delete(client):
    source={"title":"Synthetic study material","number":"TEST","text":"Neni 1\nEmployment example for testing.\nNeni 2\nSecond example.","demo":True}
    result=client.post("/sources",json=source)
    assert result.status_code==200
    hits=client.get("/search",params={"q":"Employment"}).json()
    assert hits[0]["demo"] and "Neni 1" in hits[0]["locator"]
    assert client.delete("/sources/"+str(result.json()["id"])).status_code==200
    assert client.get("/search").json()==[]

@pytest.mark.parametrize("language,question",[("sq","A mund të largohem nga puna?"),("en","What is a legal deadline?"),("sr","Kako se podnosi zahtev?")])
def test_chat_without_provider(client,language,question):
    r=client.post("/chat",json={"question":question,"language":language})
    assert r.status_code==200 and r.json()["mode"]=="insufficient"
    cid=r.json()["conversation_id"]
    assert len(client.get(f"/conversations/{cid}").json()["messages"])==2
    assert client.post("/chat",json={"question":"Follow up","language":language,"conversation_id":cid}).status_code==200
    assert client.delete(f"/conversations/{cid}").status_code==200

def test_citations_and_chunking():
    s=[{"id":3,"text":"Example"}]
    assert ai.validate_citations("Example [S3]",s)==s
    with pytest.raises(ValueError): ai.validate_citations("Example [S9]",s)
    assert len(ai.article_chunks("Neni 1\nText\nNeni 2\nMore"))==2
    assert ai.cosine([0,0],[1,1])==0

def test_generate_edit_and_export(client):
    g=client.post("/generate",json={"title":"Kërkesë","context":"Faktet: çështje dhe šđčćž","language":"sq"}).json()
    assert "[Data]" in g["body"]
    doc=client.post("/documents",json=g).json()
    did=doc["id"]
    g["body"]+="\nPërmbajtja e redaktuar."
    assert client.put(f"/documents/{did}",json=g).status_code==200
    assert len(client.get(f"/documents/{did}/versions").json())==2
    raw=client.get(f"/documents/{did}/export/docx").content
    assert "Kërkesë" in Word(BytesIO(raw)).paragraphs[0].text
    pdf=client.get(f"/documents/{did}/export/pdf")
    assert pdf.status_code==200
    assert "Kërkesë" in PdfReader(BytesIO(pdf.content)).pages[0].extract_text()
    assert "šđčćž" in client.get(f"/documents/{did}/export/txt").content.decode()
    assert client.delete(f"/documents/{did}").status_code==200

def test_upload_and_analysis(client):
    r=client.post("/analyze",files={"file":("test.txt","Datë 12.03.2026\nExample".encode(),"text/plain")})
    assert r.status_code==200
    assert r.json()["mode"]=="local"
    assert "12.03.2026" in r.json()["details"]["summary"]
    assert client.post("/analyze",files={"file":("test.xyz",b"sample","application/octet-stream")}).status_code==400
    assert client.delete("/analyses/"+str(r.json()["id"])).status_code==200

def test_deadline_lifecycle(client):
    d={"title":"Reminder","due":"2027-01-01","status":"open"}
    obj=client.post("/deadlines",json=d).json()
    d["status"]="done"
    updated=client.put("/deadlines/"+str(obj["id"]),json=d).json()
    assert updated["status"]=="done" and len(updated["history"])==2
    assert client.delete("/deadlines/"+str(obj["id"])).status_code==200


def test_pdf_and_word_upload(client):
    doc=Word(); doc.add_paragraph("Shembull për analizë 12.03.2026")
    buf=BytesIO(); doc.save(buf)
    r=client.post("/analyze",files={"file":("sample.docx",buf.getvalue())})
    assert r.status_code==200
    did=client.post("/documents",json={"title":"Shembull","body":"Tekst"}).json()["id"]
    pdf=client.get(f"/documents/{did}/export/pdf").content
    assert client.post("/analyze",files={"file":("sample.pdf",pdf)}).status_code==200
    assert client.post(f"/analyses/{r.json()['id']}/ask",json={"question":"Shembull"}).status_code==200

def test_report_and_template_types(client):
    report=client.post("/generate",json={"title":"Raport","kind":"report","context":"Faktet","language":"sq"}).json()
    assert "Përmbledhje ekzekutive" in report["body"] and "Faktet" in report["body"]
    contract=client.post("/generate",json={"title":"Contract","template_index":4,"language":"en"}).json()
    assert "Parties" in contract["body"]

def test_configured_generation_with_retrieved_source(client,monkeypatch):
    source=client.post("/sources",json={"title":"Example fixture","text":"Neni 1\nExample fixture text.","url":"https://gzk.rks-gov.net/"}).json()
    assert client.put(f"/sources/{source['id']}/review",json={"number":"TEST","version":"test","confirmed":True}).status_code==200
    monkeypatch.setattr(ai,"BASE","http://example.invalid")
    monkeypatch.setattr(ai,"MODEL","test-model")
    monkeypatch.setattr(ai,"complete",lambda messages:'{"interpretation":"Example explanation","citations":[{"id":1,"quote":"Example fixture text."}]}')
    r=client.post("/chat",json={"question":"Example fixture","language":"en","consent":True})
    assert r.status_code==200 and r.json()["mode"]=="ai"
    assert r.json()["citations"][0]["id"]==1

def test_gazette_parser_and_topic():
    page=official.GazettePage()
    page.feed('<a id="MainContent_gvAktet_hlActi_0" href="ActDetail.aspx?ActID=12">Example</a>')
    assert page.results[0]["act_id"]==12
    doc=official.GazettePage()
    doc.feed('<span id="MainContent_lblActName">Example</span><span id="MainContent_txtDocument">Neni 1<br>Example text</span>')
    assert "".join(doc.document)=="Neni 1\nExample text"
    assert official.topic_query("Explain 04/L-184")=="04/L-184"
    assert official.topic_query("personal question about employment")=="punës"
    assert official.topic_query("Hello") is None

def test_import_review_and_grounded_fallback(client,monkeypatch):
    monkeypatch.setattr(official,"document",lambda n:{"act_id":n,"title":"Test fixture","number":"04/L-184",
        "url":"https://gzk.rks-gov.net/ActDocumentDetail.aspx?ActID=12","text":"Neni 1\nSynthetic fixture passage.",
        "status":"unverified","language":"sq"})
    src=client.post("/official/import/12").json()
    assert src["status"]=="unverified"
    assert client.post("/chat",json={"question":"Synthetic fixture"}).json()["mode"]=="insufficient"
    assert client.put(f"/sources/{src['id']}/review",json={"number":"04/L-184","version":"fixture","confirmed":True}).status_code==200
    response=client.post("/chat",json={"question":"Synthetic fixture","language":"en"}).json()
    assert response["mode"]=="extractive" and response["citations"][0]["locator"]=="Neni 1"
    assert "Synthetic fixture passage." in response["citations"][0]["quote"]

def test_invalid_model_quote_uses_excerpts(client,monkeypatch):
    source=client.post("/sources",json={"title":"Test fixture","text":"Neni 1\nSynthetic fixture passage.",
        "url":"https://gzk.rks-gov.net/"}).json()
    client.put(f"/sources/{source['id']}/review",json={"number":"TEST","version":"fixture","confirmed":True})
    monkeypatch.setattr(ai,"BASE","http://example.invalid")
    monkeypatch.setattr(ai,"MODEL","test")
    monkeypatch.setattr(ai,"complete",lambda messages:'{"interpretation":"Unsupported","citations":[{"id":999,"quote":"Invented passage"}]}')
    r=client.post("/chat",json={"question":"Synthetic fixture","consent":True}).json()
    assert r["mode"]=="extractive" and "Unsupported" not in r["text"]

def test_attachment_context_persists(client):
    analysis=client.post("/analyze",files={"file":("sample.txt",b"Example document")}).json()
    first=client.post("/chat",json={"question":"Example","analysis_id":analysis["id"],"official_search":False}).json()
    cid=first["conversation_id"]
    client.post("/chat",json={"question":"Follow up","conversation_id":cid,"official_search":False})
    messages=client.get(f"/conversations/{cid}").json()["messages"]
    assert messages[2]["citations"][0]["attachment_id"]==analysis["id"]

