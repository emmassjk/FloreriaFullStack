-- Crear la tabla de categorías
CREATE TABLE categoria (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
);

-- Crear la tabla de productos
CREATE TABLE producto (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(255) NOT NULL,
    descripcion VARCHAR(255),
    precio BIGINT,
    imagen VARCHAR(255),
    activo BOOLEAN DEFAULT TRUE,
    categoria_id BIGINT,
    FOREIGN KEY (categoria_id) REFERENCES categoria(id)
);

-- Insertar datos en la tabla de categorías
INSERT INTO categoria (id, nombre) VALUES
('Electrónicos', 'Dispositivos y gadgets electrónicos'),
('Ropa', 'Prendas de vestir para todas las edades'),
('Hogar', 'Artículos para el hogar y decoración');

-- Insertar datos en la tabla de productos
INSERT INTO producto (nombre, descripcion, precio, imagen, activo, categoria_id) VALUES
('Laptop', 'Laptop de última generación', 1200, NULL, TRUE, 1),
('Smartphone', 'Teléfono inteligente con cámara de alta resolución', 800, NULL, TRUE, 1),
('Camiseta', 'Camiseta de algodón con diseño moderno', 25, NULL, TRUE, 2),
('Pantalón', 'Pantalón de mezclilla para hombre', 50, NULL, TRUE, 2),
('Sofá', 'Sofá de tres plazas para sala de estar', 500, NULL, TRUE, 3),
('Mesa de centro', 'Mesa de centro de madera', 150, NULL, TRUE, 3);
