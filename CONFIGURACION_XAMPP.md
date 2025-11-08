# 🔧 Configuración con XAMPP

## 📋 Pasos para configurar la base de datos en XAMPP

### 1️⃣ Iniciar XAMPP

1. Abre **XAMPP Control Panel**
2. Inicia los servicios:
   - ✅ **Apache** (para phpMyAdmin)
   - ✅ **MySQL** (para la base de datos)

### 2️⃣ Crear la Base de Datos

#### Opción A: Usando phpMyAdmin (Recomendado - Más Fácil)

1. Abre tu navegador y ve a: **http://localhost/phpmyadmin**

2. Haz clic en la pestaña **"SQL"** en el menú superior

3. Copia y pega **TODO** el contenido del archivo:
   ```
   backend/database/setup_mysql.sql
   ```

4. Haz clic en el botón **"Continuar"** o **"Go"**

5. ✅ ¡Listo! Deberías ver un mensaje de éxito

#### Opción B: Usando línea de comandos

```bash
# 1. Abre CMD o PowerShell
# 2. Navega a la carpeta de MySQL de XAMPP (ajusta la ruta si es necesario)
cd C:\xampp\mysql\bin

# 3. Ejecuta el script
mysql -u root -p < "C:\Users\ASUS\Desktop\traductor\backend\database\setup_mysql.sql"

# Si no tienes contraseña en XAMPP (por defecto):
mysql -u root < "C:\Users\ASUS\Desktop\traductor\backend\database\setup_mysql.sql"
```

### 3️⃣ Verificar que se creó correctamente

1. En phpMyAdmin, busca en el panel izquierdo la base de datos **`traductor_db`**
2. Haz clic en ella
3. Deberías ver la tabla **`palabras`**
4. Haz clic en **`palabras`** y luego en **"Examinar"**
5. Deberías ver aproximadamente **160 palabras** insertadas

### 4️⃣ Configurar el archivo .env del Backend

1. Ve a la carpeta: `backend/`

2. Crea un archivo llamado **`.env`** (copia de `.env.example`)

3. Edita el archivo `.env` con estas credenciales de XAMPP:

```env
# Configuración para XAMPP (por defecto)
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=traductor_db
DB_PORT=3306
PORT=3000
```

**NOTA:** Por defecto, XAMPP no tiene contraseña para el usuario `root`, por eso `DB_PASSWORD` está vacío.

### 5️⃣ Instalar y ejecutar el Backend

```bash
# 1. Abre una terminal en la carpeta backend
cd backend

# 2. Instala las dependencias
npm install

# 3. Inicia el servidor
npm run dev
```

Deberías ver:
```
✅ Conexión exitosa a la base de datos MySQL
🚀 Servidor corriendo en http://localhost:3000
```

### 6️⃣ Instalar y ejecutar el Frontend

```bash
# En otra terminal, ve a la carpeta frontend
cd frontend

# Instala las dependencias
npm install

# Inicia la aplicación
npm run dev
```

Deberías ver:
```
VITE v5.x.x  ready in xxx ms

➜  Local:   http://localhost:5173/
```

### 7️⃣ Probar la aplicación

1. Abre tu navegador en: **http://localhost:5173**
2. Deberías ver la interfaz del traductor
3. Deberías ver las 160 palabras cargadas
4. Prueba agregar, editar, buscar y eliminar palabras

## 🔍 Verificar la conexión

### Probar el Backend directamente:

Abre tu navegador en: **http://localhost:3000**

Deberías ver:
```json
{
  "message": "🌐 API Traductor Español-Inglés",
  "version": "1.0.0",
  "endpoints": {
    "getAll": "GET /api/words",
    "getById": "GET /api/words/:id",
    ...
  }
}
```

### Probar obtener todas las palabras:

Abre: **http://localhost:3000/api/words**

Deberías ver un JSON con todas las palabras.

## ❗ Solución de Problemas

### Error: "Access denied for user 'root'@'localhost'"

**Solución:** Tu XAMPP tiene contraseña configurada.

1. Ve a phpMyAdmin
2. Haz clic en "User accounts"
3. Busca el usuario `root` y verifica si tiene contraseña
4. Actualiza el archivo `.env` con la contraseña correcta:
   ```env
   DB_PASSWORD=tu_password_aqui
   ```

### Error: "Database 'traductor_db' doesn't exist"

**Solución:** El script SQL no se ejecutó correctamente.

1. Ve a phpMyAdmin
2. Ejecuta manualmente el script `setup_mysql.sql`
3. Verifica que la base de datos aparezca en el panel izquierdo

### Error: "Cannot connect to MySQL"

**Solución:** MySQL no está corriendo.

1. Abre XAMPP Control Panel
2. Verifica que MySQL esté en estado "Running"
3. Si no, haz clic en "Start"

### Error: "Port 3306 is already in use"

**Solución:** Otro servicio está usando el puerto.

1. Cierra otros programas que usen MySQL
2. O cambia el puerto en XAMPP:
   - Abre `C:\xampp\mysql\bin\my.ini`
   - Busca `port=3306`
   - Cámbialo a otro puerto (ej: `3307`)
   - Actualiza el `.env` con el nuevo puerto

### Error: "Port 3000 is already in use" (Backend)

**Solución:**
```bash
# Opción 1: Mata el proceso en el puerto 3000
netstat -ano | findstr :3000
taskkill /PID [numero_del_proceso] /F

# Opción 2: Cambia el puerto en .env
PORT=3001
```

## 📊 Estructura de la Base de Datos Creada

```
traductor_db
└── palabras
    ├── id (INT, AUTO_INCREMENT, PRIMARY KEY)
    ├── palabra_espanol (VARCHAR 255)
    ├── palabra_ingles (VARCHAR 255)
    ├── created_at (TIMESTAMP)
    └── updated_at (TIMESTAMP)
```

## 📝 Datos Incluidos

El script incluye **160+ palabras** organizadas en categorías:
- ✅ Saludos y expresiones básicas (10)
- ✅ Respuestas comunes (5)
- ✅ Familia (12)
- ✅ Lugares (10)
- ✅ Animales (10)
- ✅ Comida y bebida (15)
- ✅ Objetos comunes (10)
- ✅ Colores (10)
- ✅ Números (10)
- ✅ Días de la semana (7)
- ✅ Meses (12)
- ✅ Verbos comunes (20)
- ✅ Adjetivos (16)
- ✅ Otros (20+)

## ✅ Checklist Final

- [ ] XAMPP instalado
- [ ] Apache y MySQL iniciados en XAMPP
- [ ] Base de datos creada con el script SQL
- [ ] Tabla `palabras` visible en phpMyAdmin
- [ ] Archivo `.env` configurado en backend
- [ ] Dependencias instaladas (`npm install`) en backend
- [ ] Dependencias instaladas (`npm install`) en frontend
- [ ] Backend corriendo en http://localhost:3000
- [ ] Frontend corriendo en http://localhost:5173
- [ ] Aplicación funcional con datos cargados

## 🎉 ¡Todo listo!

Si completaste todos los pasos, tu aplicación debería estar funcionando perfectamente con XAMPP.
