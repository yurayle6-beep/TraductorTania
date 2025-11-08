# 📋 INSTRUCCIONES DE INSTALACIÓN Y USO

## ⚡ Inicio Rápido (3 pasos)

### 1️⃣ Configurar Base de Datos

Abre MySQL y ejecuta:

```sql
CREATE DATABASE traductor_db;
USE traductor_db;

CREATE TABLE palabras (
  id INT AUTO_INCREMENT PRIMARY KEY,
  palabra_espanol VARCHAR(255) NOT NULL,
  palabra_ingles VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Datos de ejemplo
INSERT INTO palabras (palabra_espanol, palabra_ingles) VALUES
('hola', 'hello'),
('adiós', 'goodbye'),
('gracias', 'thank you');
```

### 2️⃣ Configurar Backend

```bash
# 1. Ir a la carpeta backend
cd backend

# 2. Instalar dependencias
npm install

# 3. Crear archivo .env
# Copia .env.example a .env y edita con tus datos:
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=TU_PASSWORD_AQUI
DB_NAME=traductor_db
DB_PORT=3306
PORT=3000

# 4. Iniciar servidor
npm run dev
```

### 3️⃣ Configurar Frontend

```bash
# En otra terminal:

# 1. Ir a la carpeta frontend
cd frontend

# 2. Instalar dependencias
npm install

# 3. Iniciar aplicación
npm run dev
```

## 🌐 Acceder a la Aplicación

- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000

## 📝 Pasos Detallados para Conectar TU Base de Datos

### Si ya tienes una base de datos MySQL:

1. **Edita el archivo `backend/.env`** con tus credenciales:
   ```env
   DB_HOST=tu_host          # Ejemplo: localhost o 127.0.0.1
   DB_USER=tu_usuario       # Ejemplo: root o tu usuario
   DB_PASSWORD=tu_password  # Tu contraseña de MySQL
   DB_NAME=traductor_db     # Nombre de tu base de datos
   DB_PORT=3306            # Puerto de MySQL (por defecto 3306)
   PORT=3000               # Puerto del servidor backend
   ```

2. **Ejecuta el script SQL** en tu base de datos:
   - Abre el archivo `backend/database/schema.sql`
   - Ejecuta el contenido en tu cliente MySQL (Workbench, phpMyAdmin, etc.)

### Si usas PostgreSQL en lugar de MySQL:

1. **Instala el driver de PostgreSQL**:
   ```bash
   cd backend
   npm uninstall mysql2
   npm install pg
   ```

2. **Modifica `backend/config/database.js`**:
   ```javascript
   import pkg from 'pg';
   const { Pool } = pkg;
   import dotenv from 'dotenv';

   dotenv.config();

   const pool = new Pool({
     host: process.env.DB_HOST,
     user: process.env.DB_USER,
     password: process.env.DB_PASSWORD,
     database: process.env.DB_NAME,
     port: process.env.DB_PORT || 5432
   });

   export default pool;
   ```

3. **Adapta el schema SQL** para PostgreSQL:
   ```sql
   CREATE TABLE palabras (
     id SERIAL PRIMARY KEY,
     palabra_espanol VARCHAR(255) NOT NULL,
     palabra_ingles VARCHAR(255) NOT NULL,
     created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
     updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
   );
   ```

### Si usas MongoDB:

1. **Instala mongoose**:
   ```bash
   cd backend
   npm install mongoose
   ```

2. **Crea `backend/config/database.js` para MongoDB**:
   ```javascript
   import mongoose from 'mongoose';
   import dotenv from 'dotenv';

   dotenv.config();

   const connectDB = async () => {
     try {
       await mongoose.connect(process.env.MONGODB_URI);
       console.log('✅ Conectado a MongoDB');
     } catch (error) {
       console.error('❌ Error:', error);
       process.exit(1);
     }
   };

   export default connectDB;
   ```

3. **Crea el modelo en `backend/models/wordModel.js`**:
   ```javascript
   import mongoose from 'mongoose';

   const wordSchema = new mongoose.Schema({
     palabra_espanol: { type: String, required: true },
     palabra_ingles: { type: String, required: true }
   }, { timestamps: true });

   export default mongoose.model('Palabra', wordSchema);
   ```

## 🧪 Probar la API

### Con curl:
```bash
# Obtener todas las palabras
curl http://localhost:3000/api/words

# Crear palabra
curl -X POST http://localhost:3000/api/words \
  -H "Content-Type: application/json" \
  -d '{"palabra_espanol":"perro","palabra_ingles":"dog"}'

# Buscar palabra
curl http://localhost:3000/api/words/search/perro
```

### Con Postman o Thunder Client:
1. Importa la colección de endpoints del README
2. Prueba cada endpoint

## ❓ Preguntas Frecuentes

**P: ¿Qué hago si el puerto 3000 está ocupado?**
R: Cambia el `PORT` en el archivo `.env` del backend

**P: ¿Cómo cambio la base de datos?**
R: Edita el archivo `backend/.env` con tus credenciales

**P: ¿Funciona con XAMPP/WAMP?**
R: Sí, solo asegúrate de que MySQL esté corriendo y usa las credenciales correctas

**P: ¿Puedo usar otra base de datos?**
R: Sí, sigue las instrucciones para PostgreSQL o MongoDB arriba

## 🎯 Checklist de Verificación

- [ ] MySQL/PostgreSQL/MongoDB instalado y corriendo
- [ ] Base de datos creada con el schema
- [ ] Archivo `.env` configurado con credenciales correctas
- [ ] Dependencias instaladas en backend (`npm install`)
- [ ] Dependencias instaladas en frontend (`npm install`)
- [ ] Backend corriendo en puerto 3000
- [ ] Frontend corriendo en puerto 5173
- [ ] Puedes acceder a http://localhost:5173

## 🆘 Soporte

Si tienes problemas:
1. Verifica que todos los servicios estén corriendo
2. Revisa los logs en la consola del backend
3. Verifica la consola del navegador (F12)
4. Asegúrate de que las credenciales sean correctas
