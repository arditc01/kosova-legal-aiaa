import test from "node:test";
import assert from "node:assert/strict";
import {request,ApiError} from "../app/api-client.ts";

test("non-success HTTP response carries status and safe detail",async()=>{
  const prior=globalThis.fetch;
  globalThis.fetch=async()=>new Response(JSON.stringify({detail:"provider unavailable"}),{status:502});
  try{
    await assert.rejects(()=>request("/chat","POST",{question:"hello"}),e=>
      e instanceof ApiError && e.code==="http" && e.status===502 && e.detail==="provider unavailable");
  }finally{globalThis.fetch=prior;}
});
test("network failure is distinguishable from backend HTTP errors",async()=>{
  const prior=globalThis.fetch;
  globalThis.fetch=async()=>{throw new TypeError("connection refused");};
  try{await assert.rejects(()=>request("/chat","POST",{}),e=>e instanceof ApiError&&e.code==="network");}
  finally{globalThis.fetch=prior;}
});
test("request timeout has a separate error code",async()=>{
  const prior=globalThis.fetch;
  const priorTimeout=globalThis.setTimeout;
  globalThis.fetch=(_url,{signal})=>new Promise((resolve,reject)=>{
    signal.addEventListener("abort",()=>reject(new DOMException("Aborted","AbortError")));
  });
  globalThis.setTimeout=(fn)=>{queueMicrotask(fn);return 1;};
  try{await assert.rejects(()=>request("/chat","POST",{}),e=>e instanceof ApiError&&e.code==="timeout");}
  finally{globalThis.fetch=prior;globalThis.setTimeout=priorTimeout;}
});
