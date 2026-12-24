-- İkiz Kum (emirr.com.tr/ikizkum) isimsiz sayımı
-- Yalnız günlük toplam tutulur: gün, olay adı, adet. Kişi, cihaz, IP ya da tarayıcı bilgisi yoktur.
-- Tabloya yalnız sunucu (service role) erişir. Yeniden çalıştırılabilir; var olan sayıları silmez,
-- başka tabloya dokunmaz.

create table if not exists public.ikizkum_sayim (
  gun date not null,
  olay text not null check (olay ~ '^[a-z]+(-[a-z0-9]+)?$' and char_length(olay) <= 20),
  adet bigint not null default 0 check (adet >= 0),
  primary key (gun, olay)
);

alter table public.ikizkum_sayim enable row level security;
revoke all on public.ikizkum_sayim from anon, authenticated, service_role;
grant select, insert, update on public.ikizkum_sayim to service_role;

-- Gelen her olayın bugünkü toplamını bir artırır. Sıralı yazar ki aynı anda gelen istekler birbirini kilitlemesin.
create or replace function public.ikizkum_say(olaylar text[]) returns void
language sql volatile security invoker set search_path = '' as $$
  insert into public.ikizkum_sayim as s (gun, olay, adet)
  select distinct (now() at time zone 'Europe/Istanbul')::date, o, 1 from unnest(olaylar) as o order by 2
  on conflict (gun, olay) do update set adet = s.adet + 1;
$$;
revoke all on function public.ikizkum_say(text[]) from public, anon, authenticated;
grant execute on function public.ikizkum_say(text[]) to service_role;

-- Okunacak yer burası: Table Editor > ikizkum_ozet
create or replace view public.ikizkum_ozet with (security_invoker = true) as
select m.sira, m.olcu,
  coalesce(sum(t.adet), 0)::bigint as toplam,
  coalesce(sum(t.adet) filter (where t.gun = b.bugun), 0)::bigint as bugun,
  coalesce(sum(t.adet) filter (where t.gun > b.bugun - 7), 0)::bigint as son_7_gun
from (
  values (1, 'acti', 'Oyunu açan'), (2, 'oynadi', 'Oynayan'), (3, 'dort-dakika', '4 dakikadan uzun oynayan'),
    (4, 'dondu', 'Sonraki günlerde dönen'), (5, 'yolladi', 'Link yollayan'), (6, 'linkle', 'Linkle gelip oynayan')
  union all
  select 6 + n, 'gecti-' || n, n || '. bölümü geçen' from generate_series(1, 30) as n
) as m (sira, olay, olcu)
cross join (select (now() at time zone 'Europe/Istanbul')::date as bugun) as b
left join public.ikizkum_sayim as t on t.olay = m.olay
group by m.sira, m.olcu
order by m.sira;
revoke all on public.ikizkum_ozet from anon, authenticated;

notify pgrst, 'reload schema';
