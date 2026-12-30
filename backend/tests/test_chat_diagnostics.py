import os
os.environ["DATABASE_URL"]="sqlite://"
os.environ["AI_BASE_URL"]=""
os.environ["AI_MODEL"]=""
os.environ["AI_API_KEY"]=""
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool
from app.main import app, db, Base, ai, official

def test_chat_with_missing_provider_returns_explicit_status_and_saves(monkeypatch):
    monkeypatch.setattr(official,"search",lambda term: [])
    monkeypatch.setattr(ai,"BASE","")
    monkeypatch.setattr(ai,"MODEL","")
    engine=create_engine("sqlite://",connect_args={"check_same_thread":False},poolclass=StaticPool)
    Base.metadata.create_all(engine)
    factory=sessionmaker(bind=engine,expire_on_commit=False)
    def dependency():
        with factory() as session: yield session
    app.dependency_overrides[db]=dependency
    try:
        with TestClient(app) as client:
            health=client.get("/health").json()
            assert health["provider_url_configured"] is False
            assert health["model_configured"] is False
            response=client.post("/chat",json={"question":"Where can I find public labor law?","language":"en"})
            assert response.status_code==200
            assert response.json()["mode"]=="insufficient"
            assert response.json()["text"]
            history=client.get("/conversations/"+str(response.json()["conversation_id"])).json()["messages"]
            assert len(history)==2
            assert history[1]["mode"]=="insufficient"
    finally:
        app.dependency_overrides.clear()
        engine.dispose()

def test_provider_http_auth_failure_uses_real_provider_code(monkeypatch):
    import httpx
    monkeypatch.setattr(ai,"BASE","http://provider.invalid/v1")
    monkeypatch.setattr(ai,"MODEL","configured-model")
    request=httpx.Request("POST","http://provider.invalid/v1/chat/completions")
    response=httpx.Response(401,request=request)
    monkeypatch.setattr(ai,"complete",lambda messages: (_ for _ in ()).throw(
        httpx.HTTPStatusError("unauthorized",request=request,response=response)))
    source={"id":1,"source_id":1,"title":"Fixture","number":"04/L-1","url":"https://gzk.rks-gov.net/x",
        "version":"test","status":"reviewed","demo":False,"locator":"Neni 1","text":"An exact verified source passage."}
    monkeypatch.setattr(ai,"retrieve",lambda *args,**kwargs:[source])
    result=ai.answer(None,"A sufficiently detailed legal question","en",[],consent=True)
    assert result["note"]=="provider_http_401"
