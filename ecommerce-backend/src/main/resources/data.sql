-- Products (MySQL friendly)
INSERT INTO product (name, description, category, image_url, price, stock) VALUES
('Laptop Pro 15', 'Powerful laptop for professionals', 'Electronics', '/images/banner/laptop.webp', 1299.00, 12),
('Wireless Mouse', 'Ergonomic, silent clicks', 'Accessories', '/images/products/f2.jpg', 24.99, 200),
('Mechanical Keyboard', 'RGB, blue switches', 'Accessories', '/images/products/f3.jpg', 79.99, 80),
('Noise Cancelling Headphones', 'Over-ear Bluetooth headphones', 'Audio', '/images/products/f4.jpg', 149.99, 60),
('Smartphone X', '6.5\" OLED, 128GB', 'Mobiles', '/images/products/n1.jpg', 899.00, 40),
('Phone Case X', 'Shockproof case', 'Mobiles', '/images/products/n2.jpg', 19.99, 300),
('Tempered Glass X', '9H protection', 'Mobiles', '/images/products/n3.jpg', 12.99, 500),
('Gaming Chair', 'Lumbar support, adjustable', 'Furniture', '/images/products/f5.jpg', 199.99, 25),
('4K Monitor 27"', 'IPS, 144Hz', 'Electronics', '/images/products/f6.jpg', 349.99, 30),
('USB-C Hub', '8-in-1 adapter', 'Accessories', '/images/products/f7.jpg', 39.99, 150),
('Bluetooth Speaker', 'Portable with deep bass', 'Audio', '/images/products/f8.jpg', 59.99, 120);

-- Related (recommendations)
INSERT INTO related_product (product_id, related_product_id, relation) VALUES
((SELECT id FROM product WHERE name='Laptop Pro 15'), (SELECT id FROM product WHERE name='Wireless Mouse'), 'accessory'),
((SELECT id FROM product WHERE name='Laptop Pro 15'), (SELECT id FROM product WHERE name='Mechanical Keyboard'), 'accessory'),
((SELECT id FROM product WHERE name='Smartphone X'), (SELECT id FROM product WHERE name='Phone Case X'), 'bundle'),
((SELECT id FROM product WHERE name='Smartphone X'), (SELECT id FROM product WHERE name='Tempered Glass X'), 'bundle');


