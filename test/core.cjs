const { test } = require('node:test');
const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const mongoose = require('mongoose');
const { setTimeout: delay } = require('node:timers/promises');

test('Core data layer with an isolated database', async t => {
  const uri = process.env.TEST_MONGODB_URI || 'mongodb://127.0.0.1:27017/?replicaSet=rs0';
  const url = new URL(uri);
  url.pathname = '/core_test_' + new mongoose.Types.ObjectId();
  await mongoose.connect(url.href, { serverSelectionTimeoutMS: 8000 });
  t.after(async () => {
    await mongoose.connection.dropDatabase();
    await mongoose.disconnect();
  });
  const port = 34129;
  const api = spawn(process.execPath, ['dist/main.js'], {
    env: { ...process.env, PORT: String(port), MONGODB_URI: url.href },
    stdio: 'inherit',
  });
  t.after(() => api.kill());
  const base = 'http://127.0.0.1:' + port + '/api/';
  for (let i = 0; i < 100; i++) {
    if (api.exitCode !== null) throw Error('API startup failed');
    try { await fetch(base); break; } catch { await delay(100); }
  }
  async function request(path, status, body) {
    const res = await fetch(base + path, body && {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    assert.equal(res.status, status, path + ' ' + JSON.stringify(data));
    return data;
  }
  const person = {name:'Amina',email:'amina@example.org',profile:{location:'Kakuma'},skills:['React']};
  await request('users',400,{...person,password:'invalid'});
  await request('users',400,{...person,skills:[7]});
  const a = await request('users',201,person);
  assert.equal((await request('users/'+a._id,200)).profile.location,'Kakuma');
  await request('users',409,person);
  await request('users/bad',400);
  const b = await request('users',201,{name:'Kim',email:'kim@example.org'});
  const body = {name:'Developers Kenya',description:'Coding in Kakuma',type:'professional',userId:a._id};
  await request('communities',400,{...body,userId:'bad'});
  const c = await request('communities',201,body);
  assert.equal(c.slug,'developers-kenya');
  await request('communities',409,{...body,name:'Developers--Kenya'});
  assert.equal((await request('communities?search=Kakuma',200))[0]._id,c._id);
  const path = 'communities/'+c._id;
  await request(path,200);
  const members = path+'/members';
  const admin = await mongoose.connection.collection('memberships').findOne({communityId:new mongoose.Types.ObjectId(c._id)});
  assert.equal(admin.role,'admin');
  assert.equal(String(admin.userId),a._id);
  await request(members,409,{userId:a._id});
  await request(members,400,{userId:'bad'});
  await request(members,404,{userId:new mongoose.Types.ObjectId()});
  await request(members,400,{userId:b._id,role:'admin'});
  assert.equal((await request(members,201,{userId:b._id})).role,'member');
  await request(members,409,{userId:b._id});
});
