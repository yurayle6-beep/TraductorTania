-- Crear base de datos
CREATE DATABASE IF NOT EXISTS traductor_db;
USE traductor_db;

-- Crear tabla de palabras
CREATE TABLE IF NOT EXISTS palabras (
  id INT AUTO_INCREMENT PRIMARY KEY,
  palabra_espanol VARCHAR(255) NOT NULL,
  palabra_ingles VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_espanol (palabra_espanol),
  INDEX idx_ingles (palabra_ingles)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insertar datos de ejemplo
INSERT INTO palabras (palabra_espanol, palabra_ingles) VALUES
('hola', 'hello'),
('adiós', 'goodbye'),
('gracias', 'thank you'),
('por favor', 'please'),
('sí', 'yes'),
('no', 'no'),
('casa', 'house'),
('perro', 'dog'),
('gato', 'cat'),
('agua', 'water'),
('comida', 'food'),
('libro', 'book'),
('escuela', 'school'),
('amigo', 'friend'),
('familia', 'family');
