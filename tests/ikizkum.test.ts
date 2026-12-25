import assert from "node:assert/strict";
import { afterEach, beforeEach, describe, it } from "node:test";
import { handleCount } from "../src/lib/ikizkum-sayim";

describe("İkiz Kum sayımı", () => {
  const realFetch = globalThis.fetch;
  const realEnv = { url: process.env.SUPABASE_URL, key: process.env.SUPABASE_SERVICE_ROLE_KEY };
  const realError = console.error;
  let calls: { url: string; init: RequestInit }[] = [];
  let logs: string[] = [];
  let answer: () => Response | Promise<Response> = () => new Response(null, { status: 204 });

  beforeEach(() => {
    calls = [];
    logs = [];
    answer = () => new Response(null, { status: 204 });
    process.env.SUPABASE_URL = "https://ornek.supabase.test/";
    process.env.SUPABASE_SERVICE_ROLE_KEY = "eyJ.sahte.anahtar";
    globalThis.fetch = (async (url: string, init: RequestInit) => {
      calls.push({ url, init });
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

  const send = (body: unknown, headers: Record<string, string> = {}) =>
    handleCount(new Request("https://www.emirr.com.tr/api/ikizkum", {
      method: "POST",
      headers: { origin: "https://www.emirr.com.tr", "content-type": "application/json", "x-forwarded-for": "203.0.113.7", "user-agent": "Deneme/1.0", ...headers },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }));

  it("bilinen olayları bir kez yazar, yalnız olay adını yollar", async () => {
    const res = await send(["oynadi", "gecti-1", "oynadi", "gecti-30", "gecti-31", "gecti-0", "<script>", 5, null]);
    assert.equal(res.status, 204);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, "https://ornek.supabase.test/rest/v1/rpc/ikizkum_say");
    assert.deepEqual(JSON.parse(String(calls[0].init.body)), { olaylar: ["oynadi", "gecti-1", "gecti-30"] });
    assert.ok(!JSON.stringify(calls[0].init).includes("203.0.113.7") && !JSON.stringify(calls[0].init).includes("Deneme"), "IP ve tarayıcı bilgisi gitmemeli");
  });

  it("öbür uygulamaların yedi olayı kendi adıyla geçer, listede olmayan geçmez", async () => {
    const kural = /^[a-z]+(-[a-z0-9]+)?$/; // supabase/migrations/002_ikizkum_sayim.sql içindeki denetim: bu kalıp ve en çok 20 harf
    for (const ad of ["mekik", "geceyarisi", "gozkarari", "baklava", "kurakutusu", "hepsisicak"]) {
      const olaylar = ["acti", "oynadi", "bitirdi", "dondu", "yolladi", "linkle", "istedi"].map((olay) => `${ad}-${olay}`);
      calls = [];
      assert.equal((await send(olaylar)).status, 204);
      assert.deepEqual(JSON.parse(String(calls[0].init.body)), { olaylar });
      for (const olay of olaylar) assert.ok(kural.test(olay) && olay.length <= 20, olay);
    }
    calls = [];
    for (const olay of ["mekik-gecti-1", "mekik-deneme", "torna-acti", "mekik", "mekik-", "-istedi", "istedi", "bitirdi", "mekik-istedi "]) assert.equal((await send([olay])).status, 400, olay);
    assert.equal(calls.length, 0);
  });

  it("başka siteden, kaynağı belirsiz ya da bozuk istek sayılmaz", async () => {
    assert.equal((await send(["oynadi"], { origin: "https://baska.example" })).status, 403);
    assert.equal((await handleCount(new Request("https://www.emirr.com.tr/api/ikizkum", { method: "POST", body: '["oynadi"]' }))).status, 403);
    assert.equal((await send("{bozuk")).status, 400);
    assert.equal((await send({ olaylar: ["oynadi"] })).status, 400);
    assert.equal((await send(["bilinmeyen"])).status, 400);
    assert.equal((await send(["oynadi", "x".repeat(1000)])).status, 413);
    assert.equal(calls.length, 0);
  });

  it("veritabanı yoksa ya da hata verirse 503 döner, ayrıntı sızmaz", async () => {
    answer = () => new Response('{"message":"gizli ayrıntı"}', { status: 404 });
    const res = await send(["oynadi"]);
    assert.deepEqual([res.status, await res.text()], [503, ""]);
    answer = () => { throw new Error("gizli adres"); };
    assert.equal((await send(["oynadi"])).status, 503);
    assert.equal(logs.length, 2);
    assert.ok(!logs.join().includes("gizli") && !logs.join().includes("203.0.113.7"));
    delete process.env.SUPABASE_SERVICE_ROLE_KEY;
    assert.equal((await send(["oynadi"])).status, 503);
    assert.equal(calls.length, 2);
  });

  it("yeni tür Supabase anahtarı Bearer olarak gitmez", async () => {
    const sent = () => calls.at(-1)?.init.headers as Record<string, string>;
    await send(["oynadi"]);
    assert.equal(sent().Authorization, "Bearer eyJ.sahte.anahtar");
    process.env.SUPABASE_SERVICE_ROLE_KEY = "sb_secret_sahte";
    await send(["oynadi"]);
    assert.deepEqual([sent().apikey, sent().Authorization], ["sb_secret_sahte", undefined]);
  });
});
