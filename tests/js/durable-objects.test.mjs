// Runs the Fable output of Probe.fs. Build first: dotnet fable tests/js -o tests/js/build
import { test } from "node:test";
import assert from "node:assert/strict";
import { split, ends, upgrade, autoResponse } from "./build/Probe.js";

// The Workers runtime globals, stood in for node
globalThis.WebSocketPair = class {
  constructor() { this[0] = { end: "client" }; this[1] = { end: "server" }; }
};
globalThis.WebSocketRequestResponsePair = class {
  constructor(request, response) { this.request = request; this.response = response; }
};
globalThis.Response = class {
  constructor(body, init) { this.body = body; this.status = init.status; this.webSocket = init.webSocket; }
};

test("a string frame is Text", () => {
  assert.equal(split("start"), "text:start");
});

test("an ArrayBuffer frame is Binary, not the first case", () => {
  assert.equal(split(new Uint8Array([1, 2, 3]).buffer), "binary:3");
});

test("an empty string is still Text", () => {
  assert.equal(split(""), "text:");
});

test("pair gives the client at index 0 and the server at index 1", () => {
  const [client, server] = ends();
  assert.equal(client.end, "client");
  assert.equal(server.end, "server");
});

test("upgrade answers 101 with the client end", () => {
  const client = { end: "client" };
  const res = upgrade(client);
  assert.equal(res.status, 101);
  assert.equal(res.body, null);
  assert.equal(res.webSocket, client);
});

test("autoResponse builds a WebSocketRequestResponsePair", () => {
  const pair = autoResponse("ping", "pong");
  assert.ok(pair instanceof globalThis.WebSocketRequestResponsePair);
  assert.equal(pair.request, "ping");
  assert.equal(pair.response, "pong");
});
