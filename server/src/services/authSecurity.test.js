import test from "node:test";
import assert from "node:assert/strict";
import {generateCode,hashCode} from "./authSecurity.js";

test("OTP generator returns a six-digit numeric code",()=>{
 for(let i=0;i<100;i++)assert.match(generateCode(),/^\d{6}$/);
});

test("OTP digest is deterministic and keyed by the server secret",()=>{
 const previous=process.env.JWT_SECRET;
 process.env.JWT_SECRET="test-secret-with-more-than-32-characters";
 const first=hashCode("123456");
 assert.equal(first,hashCode("123456"));
 assert.notEqual(first,hashCode("123457"));
 process.env.JWT_SECRET="a-different-test-secret-with-more-than-32-chars";
 assert.notEqual(first,hashCode("123456"));
 if(previous===undefined)delete process.env.JWT_SECRET;else process.env.JWT_SECRET=previous;
});

test("OTP digest refuses to run without a strong server secret",()=>{
 const previous=process.env.JWT_SECRET;
 delete process.env.JWT_SECRET;
 assert.throws(()=>hashCode("123456"),/JWT_SECRET/);
 if(previous!==undefined)process.env.JWT_SECRET=previous;
});
