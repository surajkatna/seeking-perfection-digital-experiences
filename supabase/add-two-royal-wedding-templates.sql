-- Add the two newly supplied, inspected wedding templates to the live catalogue.
-- Safe to run more than once.
insert into public.studio_templates (id, category, name, slug, description, is_active, sort_order)
values
('M07', 'wedding', 'The Royal Card', 'the-royal-card',
 'Royal Hindi-English wedding invitation with scratch-date reveal, four wedding functions, venue directions, blessings and guest RSVP.', true, 22),
('M08', 'wedding', 'Royal Heritage Invitation', 'royal-radhika-invitation',
 'Immersive royal wedding invitation with couple and family profiles, date reveal, six photo memories, four-day itinerary, dress codes and RSVP guest pass.', true, 23)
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
