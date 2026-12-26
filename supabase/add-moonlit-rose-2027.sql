-- Add Moonlit Rose 2027 to the Wishes collection.
-- Safe to run more than once.
insert into public.studio_templates (id, category, name, slug, description, is_active, sort_order)
values (
 'W11',
 'wishes',
 'Moonlit Rose 2027',
 'moonlit-rose-2027',
 'A romantic New Year 2027 experience with a blooming rose portal, moonlit memories, a sealed love letter, music player, rose notes and shared promises.',
 true,
 11
)
on conflict (id) do update set
 category = excluded.category,
 name = excluded.name,
 slug = excluded.slug,
 description = excluded.description,
 is_active = true,
 sort_order = excluded.sort_order,
 updated_at = now();

select category, count(*) as total_templates
from public.studio_templates
group by category
order by category;
