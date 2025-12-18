# SALUD VITAL - Sistema de Gestión de Obra Social

Sistema web completo para la gestión de afiliados y planes de una obra social desarrollado con React.js y PHP.

## 📋 Características

- ✅ Sistema de autenticación con JWT
- ✅ Dashboard con estadísticas en tiempo real
- ✅ Gestión completa de afiliados
- ✅ Administración de planes de cobertura
- ✅ Interfaz moderna y responsive
- ✅ Búsqueda y filtrado de datos
- ✅ API REST completa

## 🚀 Instalación Rápida

### 1. Instalar el Backend (PHP + MySQL)

1. Instala XAMPP desde https://www.apachefriends.org/
2. Copia la carpeta `salud-vital-backend` a `C:\xampp\htdocs\`
3. Abre phpMyAdmin: http://localhost/phpmyadmin
4. Ejecuta el script SQL ubicado en `salud-vital-backend/database/schema.sql`
5. Inicia Apache y MySQL desde el panel de XAMPP

### 2. Instalar el Frontend (React)

```bash
# Navega a la carpeta del proyecto
cd salud-vital-app

# Instala las dependencias
npm install

# Inicia la aplicación
npm start
```

La aplicación se abrirá en http://localhost:3000

## 🔑 Credenciales de Acceso

**Usuario**: admin  
**Contraseña**: admin123

## 📁 Estructura del Proyecto

```
salud-vital-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Layout.js
│   │   └── Layout.css
│   ├── context/
│   │   └── AuthContext.js
│   ├── pages/
│   │   ├── Login.js
│   │   ├── Login.css
│   │   ├── Dashboard.js
│   │   ├── Dashboard.css
│   │   ├── Afiliados.js
│   │   ├── Afiliados.css
│   │   ├── Planes.js
│   │   └── Planes.css
│   ├── services/
│   │   └── api.js
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 🛠️ Tecnologías Utilizadas

### Frontend
- React 18
- React Router DOM
- CSS3 con diseño moderno

### Backend
- PHP 7.4+
- MySQL 5.7+
- API REST

## 📡 Endpoints Disponibles

### Autenticación
- `POST /api/auth/login.php` - Iniciar sesión
- `POST /api/auth/register.php` - Registrar usuario

### Afiliados
- `GET /api/afiliados/index.php` - Obtener todos los afiliados
- `POST /api/afiliados/index.php` - Crear afiliado
- `PUT /api/afiliados/index.php` - Actualizar afiliado
- `DELETE /api/afiliados/index.php` - Eliminar afiliado

### Planes
- `GET /api/planes/index.php` - Obtener todos los planes
- `POST /api/planes/index.php` - Crear plan
- `PUT /api/planes/index.php` - Actualizar plan
- `DELETE /api/planes/index.php` - Eliminar plan

## 🎨 Características de la Interfaz

- **Diseño moderno** con gradientes y sombras suaves
- **Totalmente responsive** para móviles y tablets
- **Animaciones fluidas** y transiciones suaves
- **Colores corporativos**: Primary #0BA89B, White #FFFFFF
- **Iconos intuitivos** para mejor UX
- **Feedback visual** en todas las acciones

## 🔧 Configuración

### Cambiar la URL del Backend

Edita el archivo `src/services/api.js`:

```javascript
const API_URL = 'http://localhost/salud-vital-backend/api';
```

### Cambiar el Puerto del Frontend

Edita el archivo `package.json` en los scripts:

```json
"scripts": {
  "start": "PORT=3001 react-scripts start"
}
```

## 📱 Páginas Disponibles

### Login
- Autenticación segura con credenciales
- Validación de formularios
- Mensajes de error claros

### Dashboard
- Resumen con estadísticas
- Cards con información clave
- Diseño visual atractivo

### Afiliados
- Tabla completa de afiliados
- Búsqueda en tiempo real
- Filtrado por múltiples campos
- Estados visuales con badges

### Planes
- Cards visuales de planes
- Información detallada de coberturas
- Precios formateados
- Estados activo/inactivo

## 🐛 Solución de Problemas

### Error: "Failed to fetch"
- Verifica que XAMPP esté corriendo
- Confirma que el backend responde en http://localhost/salud-vital-backend/api/
- Revisa la consola del navegador para más detalles

### Error: "Credenciales incorrectas"
- Verifica que la base de datos esté creada
- Confirma que el usuario 'admin' existe en la tabla usuarios
- Revisa que el script SQL se ejecutó completamente

### La página no carga
- Ejecuta `npm install` para instalar las dependencias
- Verifica que el puerto 3000 no esté ocupado
- Revisa la consola para errores de compilación

## 📄 Scripts Disponibles

```bash
# Iniciar en modo desarrollo
npm start

# Crear build de producción
npm run build

# Ejecutar tests
npm test
```

## 👥 Datos de Ejemplo

El sistema incluye datos de ejemplo:
- 3 afiliados registrados
- 3 planes de cobertura (Básico, Intermedio, Premium)
- 1 usuario administrador

## 📞 Soporte

Para cualquier problema o consulta sobre el sistema, revisa la documentación completa o contacta al equipo de desarrollo.

## 📝 Licencia

Este proyecto fue desarrollado como parte del trabajo de tesis de Medisoft.

---

Desarrollado con ❤️ para Salud Vital - Obra Social
