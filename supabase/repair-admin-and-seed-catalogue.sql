-- Seeking Perfection: repair admin RLS/table grants and seed the real template catalogue.
-- Run once in Supabase SQL Editor as project owner. Safe to re-run.

-- 1) Browser roles need table privileges; RLS below still controls which rows they can access.
grant select on public.profiles to authenticated;
grant select, insert, update, delete on public.studio_templates to authenticated;
grant select, insert, update, delete on public.studio_settings to authenticated;
grant select, update on public.gift_orders to authenticated;

-- 2) Use the SECURITY DEFINER helper to avoid policy recursion through profiles.
-- The existing public.is_admin() function checks auth.uid() against profiles.role.
drop policy if exists "Admin manage templates" on public.studio_templates;
create policy "Admin manage templates" on public.studio_templates
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin manage settings" on public.studio_settings;
create policy "Admin manage settings" on public.studio_settings
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "Admin read orders" on public.gift_orders;
create policy "Admin read orders" on public.gift_orders
  for select to authenticated using (public.is_admin());

drop policy if exists "Admin update orders" on public.gift_orders;
create policy "Admin update orders" on public.gift_orders
  for update to authenticated using (public.is_admin()) with check (public.is_admin());

-- 3) Seed the 22 real templates listed in templates.json. No dummy records.
insert into public.studio_templates (id, category, name, slug, description, is_active, sort_order)
values
('W01', 'wishes', 'Aurora Midnight', 'aurora-midnight', 'A deep midnight sky with electric teal auroras and silver starlight.', true, 0),
('W02', 'wishes', 'Champagne Noir', 'champagne-noir', 'Black-tie celebration with champagne gold, ivory glass and warm lights.', true, 1),
('W03', 'wishes', 'Rose Gold Dream', 'rose-gold-dream', 'Blush rose-gold gradients with soft pearl highlights.', true, 2),
('W04', 'wishes', 'Emerald Eve', 'emerald-eve', 'A lush emerald celebration with jade glow and antique gold.', true, 3),
('W05', 'wishes', 'Lavender Sky', 'lavender-sky', 'A dreamy lilac and periwinkle night with soft silver sparkle.', true, 4),
('W06', 'wishes', 'Ocean Glow', 'ocean-glow', 'A cool ocean-blue celebration with aqua light trails.', true, 5),
('W07', 'wishes', 'Sunset Blush', 'sunset-blush', 'Warm coral, apricot and sunset-pink celebration tones.', true, 6),
('W08', 'wishes', 'Ruby Celebration', 'ruby-celebration', 'A dramatic ruby-red night with rose velvet and candle gold.', true, 7),
('W09', 'wishes', 'Icy Crystal', 'icy-crystal', 'Frosted glacier blue, clean white glass and crystal accents.', true, 8),
('W10', 'wishes', 'Citrus Pop', 'citrus-pop', 'Fresh lime, tangerine and sunshine yellow for a lively new year.', true, 9),
('P01', 'proposal', 'The Big Question', 'the-big-question', '', true, 10),
('P02', 'proposal', 'Meet Me at Midnight', 'meet-me-at-midnight', '', true, 11),
('P03', 'proposal', 'A Thousand Reasons', 'a-thousand-reasons', '', true, 12),
('P04', 'proposal', 'Our Love Story', 'our-love-story', '', true, 13),
('P05', 'proposal', 'Rose & Velvet', 'rose-velvet', '', true, 14),
('M01', 'wedding', 'The Heirloom Invite', 'the-heirloom-invite', '', true, 15),
('M02', 'wedding', 'Modern Minimal', 'modern-minimal', '', true, 16),
('M03', 'wedding', 'Royal Celebration', 'royal-celebration', '', true, 17),
('M04', 'wedding', 'Garden Ceremony', 'garden-ceremony', '', true, 18),
('M05', 'wedding', 'The Sunset Vow', 'the-sunset-vow', '', true, 19),
('P06', 'proposal', 'A Promise in Bloom', 'a-promise-in-bloom', '', true, 20),
('M06', 'wedding', 'The Garden Vow', 'the-garden-vow', '', true, 21)
on conflict (id) do update set
  category = excluded.category,
  name = excluded.name,
  slug = excluded.slug,
  description = excluded.description,
  is_active = true,
  sort_order = excluded.sort_order,
  updated_at = now();

-- 4) Ensure the agreed category prices exist without overwriting other settings.
insert into public.studio_settings (key, value) values
  ('catalog', '{"prices":{"wishes":499,"proposal":999,"wedding":1499}}'::jsonb)
on conflict (key) do update set
  value = jsonb_set(
    jsonb_set(
      jsonb_set(coalesce(public.studio_settings.value, '{}'::jsonb), '{prices,wishes}', '499'::jsonb, true),
      '{prices,proposal}', '999'::jsonb, true),
    '{prices,wedding}', '1499'::jsonb, true),
  updated_at = now();

-- 5) Verify catalogue counts. Expected: wishes 10, proposal 6, wedding 6.
select category, count(*) as total_templates
from public.studio_templates
group by category
order by category;
