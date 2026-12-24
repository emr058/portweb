// 002_ikizkum_sayim.sql dosyasını gerçek bir PostgreSQL motorunda (PGlite) çalıştırır: sayım doğru mu, dışarıya kapalı mı?
// Çalıştırma: PGLITE_FROM=/yol/@electric-sql/pglite-kurulu/package.json node supabase/tests/ikizkum.mjs
// (pglite depoya eklenmedi; yalnız bu doğrulama için gerekir.)
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const require = createRequire(process.env.PGLITE_FROM || import.meta.url);
const { PGlite } = require("@electric-sql/pglite");
const sql = readFileSync(new URL("../migrations/002_ikizkum_sayim.sql", import.meta.url), "utf8");

const out = [];
const expect = (name, cond, detail = "") => out.push([cond ? "ok  " : "FAIL", name, detail]);

// İki Supabase kurulumu denenir: yeni nesnelere kendiliğinden yetki veren (eski) ve vermeyen (yeni) proje.
for (const [project, defaults] of [
  ["eski proje", "alter default privileges in schema public grant all on tables to anon, authenticated, service_role; alter default privileges in schema public grant execute on functions to anon, authenticated, service_role;"],
  ["yeni proje", ""],
]) {
  const db = new PGlite();
  await db.exec(`create role anon nologin; create role authenticated nologin; create role service_role nologin bypassrls;
    grant usage on schema public to anon, authenticated, service_role; ${defaults}`);
  const attempt = async (role, query) => {
    await db.exec(`set role ${role}`);
    try { return { ok: true, rows: (await db.query(query)).rows }; } catch (e) { return { ok: false, err: e.message, rows: [] }; } finally { await db.exec("reset role"); }
  };
  const count = (events, role = "service_role") => attempt(role, `select public.ikizkum_say(array[${events.map(e => `'${e}'`).join(",")}]::text[])`);
  const summary = async () => Object.fromEntries((await db.query("select * from public.ikizkum_ozet")).rows.map(r => [r.olcu, [r.toplam, r.bugun, r.son_7_gun].map(Number)]));

  await db.exec(sql);
  expect(`${project}: sunucu sayabiliyor`, (await count(["oynadi", "gecti-1"])).ok);
  await count(["oynadi"]);
  await count(["oynadi", "oynadi", "deneme"]);
  let s = await summary();
  expect(`${project}: aynı istekteki tekrar bir sayılıyor`, s["Oynayan"].join() === "3,3,3", s["Oynayan"].join());
  expect(`${project}: hiç gelmeyen olay sıfır`, s["30. bölümü geçen"].join() === "0,0,0");
  expect(`${project}: özet 36 satır, deneme görünmüyor`, Object.keys(s).length === 36 && !JSON.stringify(s).includes("deneme"));

  await db.exec("insert into public.ikizkum_sayim (gun, olay, adet) select (now() at time zone 'Europe/Istanbul')::date - d, 'oynadi', 10 from unnest(array[1, 6, 7]) as d");
  s = await summary();
  expect(`${project}: bugün, son 7 gün ve toplam ayrılıyor`, s["Oynayan"].join() === "33,3,23", s["Oynayan"].join());
  await db.exec(sql);
  expect(`${project}: dosya yeniden çalışınca sayılar duruyor`, (await summary())["Oynayan"].join() === "33,3,23");
  expect(`${project}: bozuk olay adı reddediliyor`, !(await count(["<script>"])).ok);

  for (const role of ["anon", "authenticated"]) {
    const tries = [await count(["oynadi"], role), await attempt(role, "select * from public.ikizkum_sayim"), await attempt(role, "select * from public.ikizkum_ozet"),
      await attempt(role, "insert into public.ikizkum_sayim values (current_date, 'oynadi', 999)"), await attempt(role, "delete from public.ikizkum_sayim")];
    expect(`${project}: ${role} sayamıyor, okuyamıyor, yazamıyor, silemiyor`, tries.every(t => !t.ok && /permission denied/.test(t.err)), tries.filter(t => t.ok).length + " açık kapı");
  }
  expect(`${project}: sunucu anahtarı bile sayım silemiyor`, !(await attempt("service_role", "delete from public.ikizkum_sayim")).ok);
  await db.close();
}

for (const line of out) console.log(...line);
const failed = out.filter(l => l[0] === "FAIL").length;
console.log(failed ? `${failed} test başarısız` : `${out.length} test geçti`);
process.exit(failed ? 1 : 0);
