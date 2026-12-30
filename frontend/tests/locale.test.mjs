import test from "node:test";
import assert from "node:assert/strict";
import {translate} from "../app/locale.ts";
test("navigation is available in all languages",()=>{
  for(const lang of ["sq","en","sr"]){
    for(const key of ["dashboard","assistant","search","analyzer","reports","deadlines","generator","knowledge","documents","settings","help","sources"]){
      assert.notEqual(translate(lang,key),key);
    }
  }
});
test("primary and English labels differ",()=>{
  assert.equal(translate("sq","dashboard"),"Paneli");
  assert.equal(translate("en","dashboard"),"Dashboard");
  assert.equal(translate("sr","dashboard"),"Kontrolna tabla");
});

