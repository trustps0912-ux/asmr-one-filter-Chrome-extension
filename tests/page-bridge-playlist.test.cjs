const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

const source = fs.readFileSync(require("node:path").join(__dirname,"../src/page-bridge.js"), "utf8");
const playlistId = "12345678-1234-1234-1234-123456789012";

function makeContext(fetchImpl) {
  const messages = [];
  class FakeXHR {
    constructor() { this.listeners = {}; this.status = 200; this.responseText = "{}"; }
    open(method, url) { this.method = method; this.url = url; }
    addEventListener(type, callback) { this.listeners[type] = callback; }
    send(body) {
      this.body = body;
      queueMicrotask(() => this.listeners.loadend?.());
    }
  }
  const window = {
    fetch: fetchImpl,
    postMessage(data, origin) { messages.push({data, origin}); }
  };
  const context = {
    window,
    location: {href:"https://asmr.one/works", origin:"https://asmr.one", hostname:"asmr.one"},
    XMLHttpRequest: FakeXHR,
    URL,
    URLSearchParams,
    FormData,
    Request,
    Reflect,
    Promise,
    Set,
    String,
    Number,
    Object,
    Array,
    JSON,
    queueMicrotask,
    console
  };
  vm.runInNewContext(source, context, {filename:"page-bridge.js"});
  return {window, messages, FakeXHR};
}

test("Fetch bridge emits playlist-mutated with playlist ID and work IDs", async () => {
  const response = {
    ok:true,
    status:200,
    clone() { return {json:async()=>({message:"ok"})}; }
  };
  const {window, messages} = makeContext(() => Promise.resolve(response));
  await window.fetch("https://api.asmr.one/api/playlist/add-works-to-playlist", {
    method:"POST",
    body:JSON.stringify({id:playlistId, works:[123,456]})
  });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(messages.length, 1);
  assert.equal(messages[0].data.type, "playlist-mutated");
  assert.equal(messages[0].data.path, "/api/playlist/add-works-to-playlist");
  assert.deepEqual(JSON.parse(JSON.stringify(messages[0].data.requestBody)), {id:playlistId, works:[123,456]});
});

test("XHR bridge emits playlist-mutated for remove-works-from-playlist", async () => {
  const {FakeXHR, messages} = makeContext(() => Promise.resolve({ok:true,status:200,clone(){return {json:async()=>({})}}}));
  const xhr = new FakeXHR();
  xhr.open("POST", "https://api.asmr.one/api/playlist/remove-works-from-playlist");
  xhr.send(JSON.stringify({id:playlistId, works:[321]}));
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(messages.length, 1);
  assert.equal(messages[0].data.type, "playlist-mutated");
  assert.equal(messages[0].data.requestBody.id, playlistId);
  assert.deepEqual(JSON.parse(JSON.stringify(messages[0].data.requestBody.works)), [321]);
});

test("failed playlist requests do not emit mutation events", async () => {
  const response = {ok:false,status:403,clone(){return {json:async()=>({})}}};
  const {window, messages} = makeContext(() => Promise.resolve(response));
  await window.fetch("https://api.asmr.one/api/playlist/add-works-to-playlist", {
    method:"POST", body:JSON.stringify({id:playlistId,works:[123]})
  });
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(messages.length, 0);
});
