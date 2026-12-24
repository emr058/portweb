import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { afterEach, beforeEach, describe, it } from "node:test";
import { keepAwake } from "../src/lib/uyanik";

describe("Veritabanını uyanık tutan uç", () => {
  const realFetch = globalThis.fetch;
  const realEnv = { url: process.env.SUPABASE_URL, key: process.env.SUPABASE_SERVICE_ROLE_KEY };
  const realError = console.error;
  let calls: { url: URL; init: RequestInit }[] = [];
  let logs: string[] = [];
  let answer: () => Response = () => new Response("[]", { headers: { "content-range": "*/0" } });

  beforeEach(() => {
    calls = [];
    logs = [];
    answer = () => new Response("[]", { headers: { "content-range": "*/0" } });
    process.env.SUPABASE_URL = "https://ornek.supabase.test";
    process.env.SUPABASE_SERVICE_ROLE_KEY = "eyJ.sahte.anahtar";
    globalThis.fetch = (async (url: string, init: RequestInit) => {
      calls.push({ url: new URL(url), init });
      return answer();
    }) as typeof fetch;
    console.error = (...parts: unknown[]) => void logs.push(parts.join(" "));
  });
  afterEach(() => {
    globalThis.fetch = realFetch;
    console.error = realError;
    for (const [name, value] of [["SUPABASE_URL", realEnv.url], ["SUPABASE_SERVICE_ROLE_KEY", realEnv.key]] as const) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  });

  it("başvuru tablosunu üç küçük sorguyla okur, yazmaz, veri döndürmez", async () => {
    answer = () => new Response('[{"id":"gizli-kayit"}]', { headers: { "content-range": "0-0/4" } });
    const res = await keepAwake();
    assert.deepEqual([res.status, await res.text(), res.headers.get("cache-control")], [204, "", "no-store"]);
    assert.equal(calls.length, 3);
    for (const { url, init } of calls) {
      assert.equal(url.pathname, "/rest/v1/applications");
      assert.equal(url.searchParams.get("select"), "id");
      assert.ok(!init.method || init.method === "GET", "yalnız okumalı");
      assert.equal((init.headers as Record<string, string>).Range, "0-0", "en çok bir satır istemeli");
    }
    assert.equal(new Set(calls.map(c => c.url.search)).size, 3, "sorgular birbirinin aynısı olmamalı");
  });

  it("veritabanı kapalıysa ya da ayar yoksa 503 döner, ayrıntı sızmaz", async () => {
    answer = () => new Response('{"message":"gizli ayrıntı"}', { status: 540 });
    const res = await keepAwake();
    assert.deepEqual([res.status, await res.text()], [503, ""]);
    assert.equal(logs.length, 1);
    assert.ok(!logs.join().includes("gizli") && !logs.join().includes("ornek.supabase"));
    calls = [];
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    assert.equal((await keepAwake()).status, 503);
    assert.equal(calls.length, 0);
  });

  it("zamanlama ücretsiz Vercel planına uyar ve var olan uca gider", () => {
    const { crons } = JSON.parse(readFileSync("vercel.json", "utf8")) as { crons: { path: string; schedule: string }[] };
    assert.ok(crons.length >= 3, "günde en az üç kez");
    assert.equal(new Set(crons.map(c => c.schedule)).size, crons.length, "her satır ayrı saatte");
    for (const { path, schedule } of crons) {
      assert.match(schedule, /^\d{1,2} \d{1,2} \* \* \*$/, "günde birden sık çalışan satır yayını durdurur");
      assert.ok(existsSync(`src/app${path}/route.ts`), path);
    }
  });
});
