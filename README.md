# 📚 Traductor Español-Inglés - Aplicación Full Stack

Aplicación web completa para gestionar un diccionario personal español-inglés con operaciones CRUD (Crear, Leer, Actualizar, Eliminar).

## 🚀 Tecnologías Utilizadas

### Backend
- **Node.js** + **Express** - Servidor y API REST
- **MySQL** - Base de datos relacional
- **mysql2** - Driver para conexión a MySQL
- **CORS** - Manejo de peticiones cross-origin
- **dotenv** - Variables de entorno

### Frontend
- **React** - Librería de UI
- **Vite** - Build tool y dev server
- **Axios** - Cliente HTTP
- **Lucide React** - Iconos modernos
- **CSS3** - Estilos personalizados

## 📁 Estructura del Proyecto

```
traductor/
├── backend/
│   ├── config/
│   │   └── database.js          # Configuración de MySQL
│   ├── controllers/
│   │   └── wordController.js    # Lógica de negocio
│   ├── models/
│   │   └── wordModel.js         # Modelo de datos
│   ├── routes/
│   │   └── wordRoutes.js        # Rutas de la API
│   ├── database/
│   │   └── schema.sql           # Script SQL para crear BD
│   ├── .env.example             # Ejemplo de variables de entorno
│   ├── .gitignore
│   ├── package.json
│   └── server.js                # Punto de entrada del servidor
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx              # Componente principal
│   │   ├── main.jsx             # Punto de entrada
│   │   └── index.css            # Estilos globales
│   ├── index.html
│   ├── vite.config.js
│   ├── .gitignore
│   └── package.json
│
└── README.md
```

## 🔧 Instalación y Configuración

### 1. Configurar la Base de Datos

#### Opción A: Crear la base de datos manualmente
```sql
-- Ejecuta el archivo backend/database/schema.sql en tu cliente MySQL
mysql -u root -p < backend/database/schema.sql
```

#### Opción B: Crear desde MySQL Workbench o phpMyAdmin
1. Abre el archivo `backend/database/schema.sql`
2. Copia y ejecuta el contenido en tu cliente MySQL

### 2. Configurar el Backend

```bash
# Navegar a la carpeta backend
cd backend

# Instalar dependencias
npm install

# Crear archivo .env con tus credenciales
cp .env.example .env

# Editar .env con tus datos:
# DB_HOST=localhost
# DB_USER=tu_usuario
# DB_PASSWORD=tu_password
# DB_NAME=traductor_db
# DB_PORT=3306
# PORT=3000
```

### 3. Configurar el Frontend

```bash
# Navegar a la carpeta frontend
cd frontend

# Instalar dependencias
npm install
```

## ▶️ Ejecutar la Aplicación

### Iniciar el Backend (Terminal 1)
```bash
cd backend
npm run dev
```
El servidor estará corriendo en: `http://localhost:3000`

### Iniciar el Frontend (Terminal 2)
```bash
cd frontend
npm run dev
```
La aplicación estará disponible en: `http://localhost:5173`

## 📡 API Endpoints

### Base URL: `http://localhost:3000/api`

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/words` | Obtener todas las palabras |
| GET | `/words/:id` | Obtener palabra por ID |
| GET | `/words/search/:term` | Buscar palabras |
| POST | `/words` | Crear nueva palabra |
| PUT | `/words/:id` | Actualizar palabra |
| DELETE | `/words/:id` | Eliminar palabra |

### Ejemplos de Uso

#### Crear palabra
```bash
POST http://localhost:3000/api/words
Content-Type: application/json

{
  "palabra_espanol": "hola",
  "palabra_ingles": "hello"
}
```

#### Actualizar palabra
```bash
PUT http://localhost:3000/api/words/1
Content-Type: application/json

{
  "palabra_espanol": "adiós",
  "palabra_ingles": "goodbye"
}
```

#### Buscar palabra
```bash
GET http://localhost:3000/api/words/search/hola
```

## 🎨 Características

- ✅ **CRUD Completo**: Crear, leer, actualizar y eliminar palabras
- 🔍 **Búsqueda en tiempo real**: Busca en español o inglés
- 🎨 **Interfaz moderna**: Diseño responsive y atractivo
- ⚡ **Rápido**: Vite para desarrollo ultra-rápido
- 🔒 **Validaciones**: Validación de datos en frontend y backend
- 📱 **Responsive**: Funciona en móviles, tablets y desktop
- 🎯 **UX optimizada**: Mensajes de confirmación y feedback visual

## 🗄️ Estructura de la Base de Datos

### Tabla: `palabras`

| Campo | Tipo | Descripción |
|-------|------|-------------|
| id | INT | Primary Key, Auto Increment |
| palabra_espanol | VARCHAR(255) | Palabra en español |
| palabra_ingles | VARCHAR(255) | Palabra en inglés |
| created_at | TIMESTAMP | Fecha de creación |
| updated_at | TIMESTAMP | Fecha de actualización |

## 🛠️ Scripts Disponibles

### Backend
- `npm start` - Inicia el servidor en modo producción
- `npm run dev` - Inicia el servidor con nodemon (auto-reload)

### Frontend
- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Preview de la build de producción

## 🔐 Variables de Entorno

Crea un archivo `.env` en la carpeta `backend/` con:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=traductor_db
DB_PORT=3306
PORT=3000
```

## 📝 Notas Importantes

1. **Asegúrate de tener MySQL instalado y corriendo**
2. **Crea la base de datos antes de iniciar el backend**
3. **Configura correctamente las credenciales en el archivo .env**
4. **Ejecuta el backend antes que el frontend**
5. **El frontend hace proxy al backend a través de Vite**

## 🐛 Solución de Problemas

### Error de conexión a la base de datos
- Verifica que MySQL esté corriendo
- Revisa las credenciales en el archivo `.env`
- Asegúrate de que la base de datos `traductor_db` exista

### Error CORS
- El backend ya tiene CORS configurado
- Verifica que el backend esté corriendo en el puerto 3000

### Puerto ocupado
- Cambia el puerto en el archivo `.env` (backend)
- Cambia el puerto en `vite.config.js` (frontend)

## 👨‍💻 Autor

Proyecto creado para el Taller Full Stack

## 📄 Licencia

ISC
