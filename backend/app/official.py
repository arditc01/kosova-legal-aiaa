"""User-initiated access to the Official Gazette's public search and document pages."""
from html.parser import HTMLParser
from functools import lru_cache
from time import time
from urllib.parse import urlencode, urlparse, parse_qs
import re
import unicodedata
import httpx

ORIGIN = "https://gzk.rks-gov.net"

class GazettePage(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.results, self.title, self.document = [], [], []
        self.capture, self.depth, self.href = None, 0, ""

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        ident = a.get("id", "")
        if self.capture:
            if tag == "br":
                if self.capture == "document": self.document.append("\n")
            elif tag not in {"img","input","hr","meta","link","wbr"}:
                self.depth += 1
            return
        if tag == "a" and ident.startswith("MainContent_gvAktet_hlActi_"):
            self.capture, self.depth, self.href = "result", 1, a.get("href", "")
            self.title_buffer = []
        elif ident == "MainContent_lblActName":
            self.capture, self.depth = "title", 1
        elif ident == "MainContent_txtDocument":
            self.capture, self.depth = "document", 1

    def handle_endtag(self, tag):
        if not self.capture or tag in {"br","img","input","hr","meta","link","wbr"}: return
        self.depth -= 1
        if self.depth: return
        if self.capture == "result":
            parsed = urlparse(self.href)
            act_id = parse_qs(parsed.query).get("ActID", [""])[0]
            if act_id.isdigit() and parsed.path == "ActDetail.aspx":
                self.results.append({"act_id":int(act_id),"title":" ".join(self.title_buffer).strip(),
                    "url":ORIGIN + "/ActDocumentDetail.aspx?ActID=" + act_id})
        self.capture = None

    def handle_data(self, data):
        if self.capture == "result": self.title_buffer.append(data.strip())
        elif self.capture == "title": self.title.append(data)
        elif self.capture == "document": self.document.append(data)

def fetch(url):
    with httpx.Client(timeout=10, follow_redirects=False) as client:
        with client.stream("GET", url) as response:
            response.raise_for_status()
            content = bytearray()
            for part in response.iter_bytes():
                content.extend(part)
                if len(content) > 4_000_000: raise ValueError("Gazette page too large")
    return content.decode("utf-8", errors="replace")

def search(term):
    return _search(term, int(time() // 900))

@lru_cache(maxsize=64)
def _search(term, period):
    # The Gazette's public form normalizes Albanian diacritics in its result URL.
    query = "".join(c for c in unicodedata.normalize("NFKD", term) if not unicodedata.combining(c))
    url = ORIGIN + "/SearchIn.aspx?" + urlencode({"Index":2,"s":query,"so":1})
    page = GazettePage()
    page.feed(fetch(url))
    def priority(item):
        title = item["title"].strip().lower()
        return (query.lower() not in title, not title.startswith(("ligj","law","zakon","закон")))
    return sorted(page.results, key=priority)[:15]

def document(act_id):
    return _document(act_id, int(time() // 3600))

@lru_cache(maxsize=32)
def _document(act_id, period):
    if not isinstance(act_id, int) or act_id <= 0: raise ValueError("Invalid act identifier")
    url = ORIGIN + "/ActDocumentDetail.aspx?ActID=" + str(act_id)
    page = GazettePage()
    page.feed(fetch(url))
    title = " ".join("".join(page.title).split())
    text = "\n".join(" ".join(line.split()) for line in "".join(page.document).splitlines())
    text = re.sub(r"\n{3,}", "\n\n", text).strip()
    if not title or not text: raise ValueError("Gazette document text unavailable")
    number = re.search(r"\b\d{2}/[A-Z]-\d+(?:-[A-Z])?\b", title, re.I)
    return {"act_id":act_id,"title":title,"number":number.group() if number else "",
        "url":url,"text":text,"status":"unverified","language":"sq"}

TOPICS = [
    ("punës", ("punë","punes","punës","punëdhën","employment","dismissal","labor","labour","radni","zaposlen","радни","запослен")),
    ("trashëgimi", ("trashëg","trasheg","inheritance","nasled","nasljed","наслед")),
    ("konsumator", ("konsumator","consumer","potroša","potrosa","потрош")),
    ("administrativ", ("administrativ","управни","administration")),
    ("dokumente publike", ("dokumente publike","public documents","information request","javnim dokument","јавним документ")),
    ("të dhënave personale", ("të dhënave personale","personal data","ličnih podataka","личних података")),
    ("familje", ("familj","family","porodi","породич")),
    ("pronësia", ("pronës","prones","property","vlasništ","власништ")),
]

def topic_query(question):
    number = re.search(r"\b\d{2}/[A-Z]-\d+(?:-[A-Z])?\b", question, re.I)
    if number: return number.group()
    lowered = question.lower()
    return next((term for term, aliases in TOPICS if any(a in lowered for a in aliases)), None)

