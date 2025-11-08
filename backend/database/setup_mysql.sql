-- ============================================
-- SCRIPT DE CREACIÓN DE BASE DE DATOS
-- Traductor Español-Inglés
-- Para MySQL (XAMPP)
-- ============================================

-- Eliminar la base de datos si existe (opcional)
DROP DATABASE IF EXISTS traductor_db;

-- Crear la base de datos
CREATE DATABASE traductor_db 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

-- Usar la base de datos
USE traductor_db;

-- ============================================
-- TABLA: palabras
-- ============================================
CREATE TABLE palabras (
    id INT AUTO_INCREMENT PRIMARY KEY,
    palabra_espanol VARCHAR(255) NOT NULL,
    palabra_ingles VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    
    -- Índices para mejorar búsquedas
    INDEX idx_espanol (palabra_espanol),
    INDEX idx_ingles (palabra_ingles)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- DATOS DE EJEMPLO
-- ============================================
INSERT INTO palabras (palabra_espanol, palabra_ingles) VALUES
-- Saludos y expresiones básicas
('hola', 'hello'),
('adiós', 'goodbye'),
('buenos días', 'good morning'),
('buenas tardes', 'good afternoon'),
('buenas noches', 'good night'),
('gracias', 'thank you'),
('de nada', 'you are welcome'),
('por favor', 'please'),
('perdón', 'sorry'),
('disculpa', 'excuse me'),

-- Respuestas comunes
('sí', 'yes'),
('no', 'no'),
('tal vez', 'maybe'),
('claro', 'of course'),
('está bien', 'okay'),

-- Familia
('familia', 'family'),
('padre', 'father'),
('madre', 'mother'),
('hermano', 'brother'),
('hermana', 'sister'),
('hijo', 'son'),
('hija', 'daughter'),
('abuelo', 'grandfather'),
('abuela', 'grandmother'),
('tío', 'uncle'),
('tía', 'aunt'),
('primo', 'cousin'),

-- Lugares
('casa', 'house'),
('escuela', 'school'),
('trabajo', 'work'),
('hospital', 'hospital'),
('tienda', 'store'),
('restaurante', 'restaurant'),
('parque', 'park'),
('biblioteca', 'library'),
('museo', 'museum'),
('cine', 'cinema'),

-- Animales
('perro', 'dog'),
('gato', 'cat'),
('pájaro', 'bird'),
('pez', 'fish'),
('caballo', 'horse'),
('vaca', 'cow'),
('cerdo', 'pig'),
('pollo', 'chicken'),
('conejo', 'rabbit'),
('ratón', 'mouse'),

-- Comida y bebida
('comida', 'food'),
('agua', 'water'),
('leche', 'milk'),
('pan', 'bread'),
('carne', 'meat'),
('pollo', 'chicken'),
('pescado', 'fish'),
('arroz', 'rice'),
('pasta', 'pasta'),
('ensalada', 'salad'),
('fruta', 'fruit'),
('verdura', 'vegetable'),
('manzana', 'apple'),
('naranja', 'orange'),
('plátano', 'banana'),

-- Objetos comunes
('libro', 'book'),
('mesa', 'table'),
('silla', 'chair'),
('puerta', 'door'),
('ventana', 'window'),
('computadora', 'computer'),
('teléfono', 'phone'),
('coche', 'car'),
('bicicleta', 'bicycle'),
('reloj', 'watch'),

-- Colores
('rojo', 'red'),
('azul', 'blue'),
('verde', 'green'),
('amarillo', 'yellow'),
('negro', 'black'),
('blanco', 'white'),
('gris', 'gray'),
('naranja', 'orange'),
('rosa', 'pink'),
('morado', 'purple'),

-- Números
('uno', 'one'),
('dos', 'two'),
('tres', 'three'),
('cuatro', 'four'),
('cinco', 'five'),
('seis', 'six'),
('siete', 'seven'),
('ocho', 'eight'),
('nueve', 'nine'),
('diez', 'ten'),

-- Días de la semana
('lunes', 'monday'),
('martes', 'tuesday'),
('miércoles', 'wednesday'),
('jueves', 'thursday'),
('viernes', 'friday'),
('sábado', 'saturday'),
('domingo', 'sunday'),

-- Meses
('enero', 'january'),
('febrero', 'february'),
('marzo', 'march'),
('abril', 'april'),
('mayo', 'may'),
('junio', 'june'),
('julio', 'july'),
('agosto', 'august'),
('septiembre', 'september'),
('octubre', 'october'),
('noviembre', 'november'),
('diciembre', 'december'),

-- Verbos comunes
('ser', 'to be'),
('estar', 'to be'),
('tener', 'to have'),
('hacer', 'to do'),
('ir', 'to go'),
('venir', 'to come'),
('ver', 'to see'),
('decir', 'to say'),
('dar', 'to give'),
('saber', 'to know'),
('querer', 'to want'),
('poder', 'to be able'),
('poner', 'to put'),
('comer', 'to eat'),
('beber', 'to drink'),
('hablar', 'to speak'),
('escribir', 'to write'),
('leer', 'to read'),
('estudiar', 'to study'),
('trabajar', 'to work'),

-- Adjetivos
('bueno', 'good'),
('malo', 'bad'),
('grande', 'big'),
('pequeño', 'small'),
('nuevo', 'new'),
('viejo', 'old'),
('rápido', 'fast'),
('lento', 'slow'),
('feliz', 'happy'),
('triste', 'sad'),
('fácil', 'easy'),
('difícil', 'difficult'),
('bonito', 'beautiful'),
('feo', 'ugly'),
('caliente', 'hot'),
('frío', 'cold'),

-- Otros
('amigo', 'friend'),
('amor', 'love'),
('tiempo', 'time'),
('día', 'day'),
('noche', 'night'),
('año', 'year'),
('mes', 'month'),
('semana', 'week'),
('hora', 'hour'),
('minuto', 'minute'),
('nombre', 'name'),
('edad', 'age'),
('dinero', 'money'),
('precio', 'price'),
('ciudad', 'city'),
('país', 'country'),
('mundo', 'world'),
('vida', 'life'),
('muerte', 'death'),
('persona', 'person');

-- ============================================
-- VERIFICACIÓN
-- ============================================
-- Mostrar todas las palabras insertadas
SELECT COUNT(*) as total_palabras FROM palabras;

-- Mostrar las primeras 10 palabras
SELECT * FROM palabras LIMIT 10;

-- ============================================
-- CONSULTAS ÚTILES PARA PRUEBAS
-- ============================================

-- Buscar palabra en español
-- SELECT * FROM palabras WHERE palabra_espanol LIKE '%hola%';

-- Buscar palabra en inglés
-- SELECT * FROM palabras WHERE palabra_ingles LIKE '%hello%';

-- Buscar en ambos idiomas
-- SELECT * FROM palabras WHERE palabra_espanol LIKE '%amor%' OR palabra_ingles LIKE '%love%';

-- Ver palabras ordenadas alfabéticamente
-- SELECT * FROM palabras ORDER BY palabra_espanol ASC;

-- ============================================
-- FIN DEL SCRIPT
-- ============================================
