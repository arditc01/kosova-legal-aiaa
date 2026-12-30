from . import ai
from pydantic import BaseModel, Field
from fastapi import HTTPException

TEMPLATES = {
 "sq": {"recipient":"[Institucioni / marrësi]","sender":"[Emri dhe të dhënat e dërguesit]","date":"[Data]","subject":"[Lënda]","facts":"[Përshkruani faktet dhe datat]","request":"[Shkruani kërkesën tuaj]","signature":"[Nënshkrimi]"},
 "en": {"recipient":"[Institution / recipient]","sender":"[Sender details]","date":"[Date]","subject":"[Subject]","facts":"[Describe facts and dates]","request":"[State your request]","signature":"[Signature]"},
 "sr": {"recipient":"[Institucija / primalac]","sender":"[Podaci pošiljaoca]","date":"[Datum]","subject":"[Predmet]","facts":"[Opišite činjenice i datume]","request":"[Navedite zahtev]","signature":"[Potpis]"}
}
class Generate(BaseModel):
    title: str = Field(min_length=1,max_length=300)
    context: str = Field(default="",max_length=12000)
    language: str = "sq"
    kind: str = "draft"
    template_index: int = Field(default=0, ge=0, le=10)
    consent: bool = False

SECTIONS = {
 "sq":["Vendimi që kundërshtohet|Arsyet|Kërkesa përfundimtare","Qëllimi|Kërkesa","Dokumentet e kërkuara|Mënyra e qasjes","Marrëdhënia e punës|Kërkesa","Palët|Objekti|Detyrimet|Afati|Nënshkrimet","Qëllimi|Veprimi i kërkuar","Deklarimi|Faktet","Qëllimi|Dokumentet shoqëruese","Çështja|Faktet|Analiza|Përfundimi","Qëllimi|Përmbajtja","Përmbajtja"],
 "en":["Decision challenged|Reasons|Requested outcome","Purpose|Request","Documents requested|Access method","Employment relationship|Request","Parties|Subject|Obligations|Term|Signatures","Purpose|Requested action","Declaration|Facts","Purpose|Attachments","Issue|Facts|Analysis|Conclusion","Purpose|Content","Content"],
 "sr":["Osporena odluka|Razlozi|Traženi ishod","Svrha|Zahtev","Traženi dokumenti|Način pristupa","Radni odnos|Zahtev","Strane|Predmet|Obaveze|Trajanje|Potpisi","Svrha|Tražena radnja","Izjava|Činjenice","Svrha|Prilozi","Pitanje|Činjenice|Analiza|Zaključak","Svrha|Sadržaj","Sadržaj"]
}

REPORT = {
 "sq":["Përmbledhje ekzekutive","Faktet e njohura","Baza ligjore dhe burimet","Procedurat e mundshme","Institucionet relevante","Kufizimet"],
 "en":["Executive summary","Known facts","Legal basis and sources","Possible procedures","Relevant institutions","Limitations"],
 "sr":["Izvršni sažetak","Poznate činjenice","Pravni osnov i izvori","Mogući postupci","Relevantne institucije","Ograničenja"]
}

def generate(data, sources):
    if data.language not in TEMPLATES: raise HTTPException(400,"Unsupported language")
    t=TEMPLATES[data.language]
    if data.consent and ai.BASE and ai.MODEL:
        prompt=("Prepare an editable "+data.kind+" in "+ai.LANG[data.language]+
          ". Use only facts supplied. Put missing details in square brackets. Do not invent laws, dates, recipients, or legal conclusions. "
          "If relevant, cite only provided sources using [S<number>]. Return plain text. Sources: "+str(sources))
        body=ai.complete([{"role":"system","content":prompt},{"role":"user","content":data.title+"\n"+data.context}])
        ai.validate_citations(body,sources)
    elif data.kind == "report":
        headings=REPORT[data.language]
        body=t["date"]+"\n\n"+"\n\n".join(str(i+1)+". "+h+"\n"+(data.context if i==1 and data.context else "["+h+"]") for i,h in enumerate(headings))
    else:
        sections=SECTIONS[data.language][data.template_index].split("|")
        body="\n".join([t["recipient"],t["sender"],t["date"],"",t["subject"]+": "+data.title,"",
            *[str(i+1)+". "+section+"\n"+(data.context if i==0 and data.context else "["+section+"]") for i,section in enumerate(sections)],
            "",t["signature"]])
    return {"title":data.title,"body":body,"kind":data.kind,"language":data.language}

