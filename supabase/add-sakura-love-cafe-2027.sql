-- Add Sakura Love Café 2027 to the New Year Wishes collection.
-- Safe to run more than once.
insert into public.studio_templates (id, category, name, slug, description, is_active, sort_order)
values (
  'W12',
  'wishes',
  'Sakura Love Café 2027',
  'sakura-love-cafe-2027',
  'A playful pastel New Year 2027 café experience with sliding bakery doors, sakura sprinkles, gachapon surprises, a couple photo booth, a cake-and-letter reveal and shared promises.',
  true,
  12
)
on conflict (id) do update set
  category = excluded.category,
  name = excluded.name,
  slug = excluded.slug,
  description = excluded.description,
  is_active = true,
  sort_order = excluded.sort_order,
  updated_at = now();

select id, category, name, slug, is_active
from public.studio_templates
where slug = 'sakura-love-cafe-2027';
