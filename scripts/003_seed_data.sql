-- Insert categories
INSERT INTO public.categories (name, slug, description) VALUES
  ('Sala', 'sala', 'Muebles para sala de estar'),
  ('Comedor', 'comedor', 'Mesas y sillas para comedor'),
  ('Dormitorio', 'dormitorio', 'Muebles para dormitorio'),
  ('Oficina', 'oficina', 'Muebles para oficina y estudio'),
  ('Exterior', 'exterior', 'Muebles para exteriores y jardín')
ON CONFLICT (slug) DO NOTHING;

-- Insert sample products
INSERT INTO public.products (name, description, price, category_id, image_url, stock, featured) VALUES
  (
    'Sofá Moderno 3 Puestos',
    'Sofá cómodo y elegante perfecto para tu sala',
    450000,
    (SELECT id FROM public.categories WHERE slug = 'sala'),
    '/placeholder.svg?height=400&width=600',
    15,
    true
  ),
  (
    'Mesa de Comedor Extensible',
    'Mesa de madera con capacidad para 6-8 personas',
    380000,
    (SELECT id FROM public.categories WHERE slug = 'comedor'),
    '/placeholder.svg?height=400&width=600',
    8,
    true
  ),
  (
    'Cama Queen Size',
    'Cama matrimonial con cabecera acolchada',
    520000,
    (SELECT id FROM public.categories WHERE slug = 'dormitorio'),
    '/placeholder.svg?height=400&width=600',
    12,
    true
  ),
  (
    'Escritorio Ejecutivo',
    'Escritorio amplio con cajones y espacio de almacenamiento',
    290000,
    (SELECT id FROM public.categories WHERE slug = 'oficina'),
    '/placeholder.svg?height=400&width=600',
    10,
    false
  ),
  (
    'Juego de Muebles de Jardín',
    'Set de mesa y 4 sillas para exterior',
    340000,
    (SELECT id FROM public.categories WHERE slug = 'exterior'),
    '/placeholder.svg?height=400&width=600',
    6,
    false
  ),
  (
    'Sillón Reclinable',
    'Sillón individual con función reclinable',
    280000,
    (SELECT id FROM public.categories WHERE slug = 'sala'),
    '/placeholder.svg?height=400&width=600',
    20,
    false
  ),
  (
    'Librero Modular',
    'Estantería versátil para libros y decoración',
    180000,
    (SELECT id FROM public.categories WHERE slug = 'oficina'),
    '/placeholder.svg?height=400&width=600',
    15,
    false
  ),
  (
    'Cómoda 6 Cajones',
    'Cómoda espaciosa para dormitorio',
    220000,
    (SELECT id FROM public.categories WHERE slug = 'dormitorio'),
    '/placeholder.svg?height=400&width=600',
    10,
    false
  )
ON CONFLICT DO NOTHING;

-- Insert website settings
INSERT INTO public.website_settings (key, value) VALUES
  ('contact_phone', '6042-6754'),
  ('contact_email', 'info@comercialpalermo.com'),
  ('schedule_weekday', 'Lun - Vie: 8:00 AM - 6:00 PM'),
  ('schedule_saturday', 'Sáb: 8:00 AM - 4:00 PM'),
  ('schedule_sunday', 'Dom: Cerrado'),
  ('address', 'San José, Costa Rica'),
  ('about_text', 'Tu tienda de confianza para muebles y decoración del hogar.')
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value;
