-- SQL schema for FerrexpressHG Website (MySQL)

-- Categories Table
CREATE TABLE `categories` (
    `category_id` INT PRIMARY KEY AUTO_INCREMENT,
    `category_name` VARCHAR(255) NOT NULL UNIQUE,
    `category_description` TEXT NULL
);

-- Products Table
CREATE TABLE `products` (
    `product_id` INT PRIMARY KEY AUTO_INCREMENT,
    `name` VARCHAR(255) NOT NULL,
    `sku` VARCHAR(100) NOT NULL UNIQUE,
    `description` TEXT NULL,
    `price` DECIMAL(10, 2) NOT NULL,
    `category_id` INT,
    `stock_quantity` INT NOT NULL DEFAULT 0,
    `image_url` VARCHAR(2083) NULL,
    `brand` VARCHAR(100) NULL,
    `dimensions` VARCHAR(100) NULL, -- e.g., "10x5x3 cm"
    `weight` DECIMAL(10,2) NULL, -- e.g., 0.5 (in kg or lbs)
    `material` VARCHAR(100) NULL,
    `date_added` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    `last_updated` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (`category_id`) REFERENCES `categories`(`category_id`)
);

-- Users Table (for CMS admin)
CREATE TABLE `users` (
    `user_id` INT PRIMARY KEY AUTO_INCREMENT,
    `username` VARCHAR(50) NOT NULL UNIQUE,
    `password_hash` VARCHAR(255) NOT NULL, -- Store hashed passwords!
    `email` VARCHAR(100) NOT NULL UNIQUE,
    `role` VARCHAR(50) DEFAULT 'editor', -- e.g., 'admin', 'editor'
    `date_created` TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Sample Data

-- Sample Categories
INSERT INTO `categories` (`category_name`, `category_description`) VALUES
('Herramientas Manuales', 'Herramientas operadas manualmente para diversas tareas.'),
('Tornillería', 'Todo tipo de tornillos, tuercas, arandelas y más.'),
('Pinturas', 'Pinturas, barnices, esmaltes y accesorios para pintar.'),
('Electricidad', 'Materiales eléctricos, cables, interruptores, bombillas.'),
('Fontanería', 'Tuberías, grifos, conexiones y accesorios de fontanería.');

-- Sample Products
INSERT INTO `products` (`name`, `sku`, `description`, `price`, `category_id`, `stock_quantity`, `image_url`, `brand`, `dimensions`, `weight`, `material`) VALUES
('Martillo de Carpintero', 'HM-MTC-001', 'Martillo de uña curva, mango de madera, 16 oz.', 12.50, 1, 50, 'placeholder_martillo.jpg', 'Truper', '30x10x3 cm', 0.45, 'Acero y Madera'),
('Juego de Destornilladores (6 piezas)', 'HM-DES-002', 'Juego de destornilladores de precisión con puntas Phillips y planas.', 18.75, 1, 35, 'placeholder_destornilladores.jpg', 'Stanley', '20x15x5 cm', 0.6, 'Acero y Plástico'),
('Llave Inglesa Ajustable 10"', 'HM-LLA-003', 'Llave ajustable cromada de 10 pulgadas.', 15.00, 1, 40, 'placeholder_llave_inglesa.jpg', 'Craftsman', '25x7x2 cm', 0.5, 'Acero al Cromo Vanadio'),
('Tornillo de Cabeza Phillips #8x1"', 'TOR-PHI-001', 'Tornillo para madera, cabeza Phillips, #8 x 1 pulgada, caja de 100.', 5.25, 2, 200, 'placeholder_tornillos_phillips.jpg', 'Ferrexpress', 'N/A', 0.2, 'Acero'),
('Tuerca Hexagonal 1/4"', 'TOR-THX-002', 'Tuerca hexagonal de acero, 1/4 de pulgada, bolsa de 50.', 3.50, 2, 300, 'placeholder_tuercas.jpg', 'Ferrexpress', 'N/A', 0.15, 'Acero'),
('Pintura Látex Blanca Interior (1 Galón)', 'PIN-LAT-001', 'Pintura látex acrílica blanca para interiores, acabado mate, 1 galón.', 25.00, 3, 60, 'placeholder_pintura_blanca.jpg', 'Comex', '20x20x25 cm', 3.8, 'Látex'),
('Brocha de Cerda Natural 2"', 'PIN-BRO-002', 'Brocha de cerda natural para pintura de aceite, 2 pulgadas.', 6.80, 3, 75, 'placeholder_brocha.jpg', 'Harris', '20x5x1 cm', 0.1, 'Cerda Natural y Madera'),
('Cable Eléctrico THW Calibre 12 (Rollo 10m)', 'ELE-CAB-001', 'Cable de cobre THW calibre 12, color negro, rollo de 10 metros.', 9.50, 4, 100, 'placeholder_cable_electrico.jpg', 'Condumex', '15x15x5 cm', 1.0, 'Cobre y PVC'),
('Bombilla LED A19 10W Luz Cálida', 'ELE-BUL-002', 'Bombilla LED de bajo consumo, 10W (equivalente a 60W), luz cálida.', 3.20, 4, 150, 'placeholder_bombilla_led.jpg', 'Philips', '10x6x6 cm', 0.05, 'Plástico y Aluminio'),
('Cinta Aislante Negra', 'ELE-CIN-003', 'Cinta aislante de PVC color negro, 19mm x 18m.', 1.50, 4, 250, 'placeholder_cinta_aislante.jpg', '3M', '10x10x2 cm', 0.08, 'PVC'),
('Tubo PVC Sanitario 4" (Tramo 1m)', 'FON-TUB-001', 'Tubo de PVC sanitario de 4 pulgadas de diámetro, tramo de 1 metro.', 4.75, 5, 80, 'placeholder_tubo_pvc.jpg', 'Amanco', '100x10x10 cm', 0.8, 'PVC'),
('Grifo Monomando para Lavabo', 'FON-GRI-002', 'Grifo monomando cromado para lavabo, diseño moderno.', 35.50, 5, 25, 'placeholder_grifo_lavabo.jpg', 'Helvex', '15x10x5 cm', 1.2, 'Latón Cromado'),
('Codo PVC 90° 1/2"', 'FON-COD-003', 'Codo de PVC de 90 grados para tubería de 1/2 pulgada.', 0.80, 5, 500, 'placeholder_codo_pvc.jpg', 'Foset', '5x5x3 cm', 0.02, 'PVC'),
('Serrucho Universal 20"', 'HM-SER-004', 'Serrucho de mano universal de 20 pulgadas para madera.', 11.20, 1, 45, 'placeholder_serrucho.jpg', 'Bellota', '50x15x2 cm', 0.7, 'Acero y Madera'),
('Arandela Plana 3/8" (Bolsa 100)', 'TOR-ARA-003', 'Arandela plana de acero galvanizado, 3/8 pulgada, bolsa de 100.', 4.00, 2, 400, 'placeholder_arandelas.jpg', 'Ferrexpress', 'N/A', 0.3, 'Acero Galvanizado');
