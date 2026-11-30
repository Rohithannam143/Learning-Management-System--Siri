import {test} from "node:test";
import assert from "node:assert/strict";
import app from "./app.js";

test("health endpoint responds without a database connection",async()=>{
 const server=app.listen(0);
 try{
  const address=server.address();
  const response=await fetch(`http://127.0.0.1:${address.port}/api/health`);
  assert.equal(response.status,200);
  const body=await response.json();
  assert.equal(body.status,"ok");
  assert.equal(body.service,"edusphere-api");
 }finally{server.close();}
});

test("auth endpoints validate malformed input before database access",async()=>{
 const server=app.listen(0);
 try{
  const address=server.address();
  const invalidLogin=await fetch(`http://127.0.0.1:${address.port}/api/auth/login`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:"not-an-email",password:"short"})});
  assert.equal(invalidLogin.status,400);
  const invalidRegister=await fetch(`http://127.0.0.1:${address.port}/api/auth/register`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:"A",email:"bad",password:"123"})});
  assert.equal(invalidRegister.status,400);
  const protectedResponse=await fetch(`http://127.0.0.1:${address.port}/api/auth/me`);
  assert.equal(protectedResponse.status,401);
 }finally{server.close();}
});
