import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { setTimeout as delay } from "node:timers/promises";

test("health endpoint reports AETHER core online", async () => {
  const port=Number(process.env.TEST_PORT||3187);
  const child=spawn(process.execPath,["server.js"],{env:{...process.env,PORT:String(port)},stdio:"ignore"});
  try {
    let response;
    for(let i=0;i<30;i++){try{response=await fetch(`http://127.0.0.1:${port}/api/health`);break;}catch{await delay(100);}}
    assert.ok(response,"server should start");
    assert.equal(response.status,200);
    const body=await response.json();
    assert.equal(body.name,"AETHER");
    assert.equal(body.status,"ok");
  } finally {child.kill();}
});
test("chat endpoint validates empty messages", async()=>{
  const port=Number(process.env.TEST_PORT||3188);
  const child=spawn(process.execPath,["server.js"],{env:{...process.env,PORT:String(port)},stdio:"ignore"});
  try{
    let response;
    for(let i=0;i<30;i++){try{response=await fetch(`http://127.0.0.1:${port}/api/chat`,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:""})});break;}catch{await delay(100);}}
    assert.ok(response,"server should start");
    assert.equal(response.status,400);
  }finally{child.kill();}
});
