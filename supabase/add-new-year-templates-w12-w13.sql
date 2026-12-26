-- Add the two New Year experiences to the existing Wishes catalogue.
insert into public.studio_templates (id, category, name, slug, description, is_active, sort_order)
values
('W12','wishes','Sakura Love Café 2027','sakura-love-cafe-2027','A kawaii strawberry bakery date with sweet notes, gachapon surprises and shared promises.',true,12),
('W13','wishes','US Wrapped 2027','us-wrapped-2027','A playful couple year-in-review with quizzes, photo memories, lucky charms and a New Year finale.',true,13)
on conflict (id) do update set
 category=excluded.category,
 name=excluded.name,
 slug=excluded.slug,
 description=excluded.description,
 is_active=true,
 sort_order=excluded.sort_order,
 updated_at=now();
