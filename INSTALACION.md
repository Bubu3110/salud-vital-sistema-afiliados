# 🚀 GUÍA DE INSTALACIÓN - SALUD VITAL

## Tiempo estimado: 20 minutos

---

## PASO 1: Preparar el Backend (10 minutos)

### 1.1 Instalar XAMPP
1. Descarga XAMPP: https://www.apachefriends.org/download.html
2. Ejecuta el instalador
3. Instala en la ruta por defecto: `C:\xampp`
4. Abre el "XAMPP Control Panel"
5. Haz clic en **"Start"** junto a Apache
6. Haz clic en **"Start"** junto a MySQL

✅ **Verificación**: Las luces deben estar en VERDE

### 1.2 Copiar el Backend
1. Tienes dos carpetas:
   - `salud-vital-backend` (Backend PHP)
   - `salud-vital-app` (Frontend React) ← Esta es la que acabas de recibir

2. Copia **SOLO** la carpeta `salud-vital-backend` a:
   ```
   C:\xampp\htdocs\
   ```

**Ruta final**: `C:\xampp\htdocs\salud-vital-backend\`

### 1.3 Crear la Base de Datos
1. Abre tu navegador
2. Ve a: http://localhost/phpmyadmin
3. Haz clic en la pestaña **"SQL"** (arriba)
4. Abre el archivo:
   ```
   C:\xampp\htdocs\salud-vital-backend\database\schema.sql
   ```
5. Copia **TODO** el contenido del archivo
6. Pega en el cuadro de texto de phpMyAdmin
7. Haz clic en **"Continuar"** (abajo a la derecha)

✅ **Verificación**: Deberías ver mensajes en verde

### 1.4 Verificar el Backend
Abre tu navegador y visita:
```
http://localhost/salud-vital-backend/api/planes/index.php
```

✅ **Deberías ver**: JSON con 3 planes de ejemplo

---

## PASO 2: Instalar el Frontend (10 minutos)

### 2.1 Requisitos Previos
Necesitas tener instalado Node.js:
- Descarga desde: https://nodejs.org/
- Versión recomendada: LTS (Long Term Support)
- Verifica la instalación abriendo CMD y ejecutando:
  ```bash
  node --version
  npm --version
  ```

### 2.2 Abrir el Proyecto en Visual Studio Code

#### Opción A: Borra la carpeta vieja
1. **Borra** tu carpeta antigua `salud-vital-app` si existe
2. Usa la **nueva** carpeta que acabas de recibir
3. Arrastra toda la carpeta a Visual Studio Code

#### Opción B: Si quieres conservar archivos
1. Haz backup de archivos importantes de tu carpeta vieja
2. Borra la carpeta vieja
3. Usa la nueva carpeta completa

### 2.3 Instalar Dependencias
1. Abre la terminal en VS Code (Ctrl + ñ o View → Terminal)
2. Asegúrate de estar en la carpeta del proyecto
3. Ejecuta:
   ```bash
   npm install
   ```
4. Espera a que termine (puede tardar 2-3 minutos)

✅ **Verificación**: Deberías ver "added X packages" sin errores

### 2.4 Iniciar la Aplicación
En la misma terminal, ejecuta:
```bash
npm start
```

✅ **Se abrirá automáticamente**: http://localhost:3000

---

## PASO 3: Probar el Sistema (2 minutos)

### 3.1 Iniciar Sesión
1. Deberías ver la página de login
2. Ingresa las credenciales:
   - **Usuario**: `admin`
   - **Contraseña**: `admin123`
3. Haz clic en "Iniciar Sesión"

✅ **Deberías ver**: El Dashboard con estadísticas

### 3.2 Navegar por el Sistema
Usa el menú lateral para visitar:
- **Dashboard** 📊: Estadísticas generales
- **Afiliados** 👥: Tabla con 3 afiliados de ejemplo
- **Planes** 📋: Cards con 3 planes de cobertura

---

## 📁 ESTRUCTURA DE CARPETAS

Después de la instalación, deberías tener:

```
C:\xampp\htdocs\
└── salud-vital-backend\      ← Backend PHP
    ├── api\
    ├── config\
    ├── database\
    └── models\

Tu ubicación elegida\
└── salud-vital-app\           ← Frontend React
    ├── public\
    ├── src\
    │   ├── components\
    │   ├── context\
    │   ├── pages\
    │   └── services\
    ├── package.json
    └── README.md
```

---

## ✅ CHECKLIST FINAL

Antes de tu demostración, verifica:

- [ ] XAMPP instalado y Apache/MySQL corriendo
- [ ] Base de datos `salud_vital_db` creada en phpMyAdmin
- [ ] Backend responde en http://localhost/salud-vital-backend/api/
- [ ] Node.js instalado (verificar con `node --version`)
- [ ] Dependencias instaladas (`npm install` ejecutado)
- [ ] Frontend corriendo en http://localhost:3000
- [ ] Login funciona con admin/admin123
- [ ] Puedes ver los 3 afiliados en la tabla
- [ ] Puedes ver los 3 planes en las cards

---

## 🐛 SOLUCIÓN DE PROBLEMAS COMUNES

### "npm is not recognized"
- **Solución**: Node.js no está instalado o no está en el PATH
- Descarga e instala Node.js desde https://nodejs.org/
- Reinicia la terminal después de instalar

### "Port 3000 is already in use"
- **Solución**: Otro programa está usando el puerto 3000
- Opción 1: Cierra otras aplicaciones React
- Opción 2: Usa otro puerto:
  ```bash
  set PORT=3001 && npm start
  ```

### "Failed to fetch" en el login
- **Solución**: El backend no está corriendo
- Verifica que Apache esté en VERDE en XAMPP
- Prueba abrir: http://localhost/salud-vital-backend/api/planes/index.php

### "Module not found"
- **Solución**: Falta ejecutar npm install
- Ejecuta en la terminal:
  ```bash
  npm install
  ```

### La página aparece en blanco
- **Solución**: Error de compilación
- Revisa la terminal donde ejecutaste `npm start`
- Lee el error y corrígelo (usualmente falta algún import)

---

## 🎓 PARA TU DEMOSTRACIÓN DE TESIS

### Datos que puedes mostrar:
- **3 Afiliados**: Juan Pérez, María González, Carlos Rodríguez
- **3 Planes**: Básico ($15,000), Intermedio ($25,000), Premium ($40,000)
- **Estadísticas en tiempo real** en el Dashboard
- **Búsqueda en tiempo real** en la tabla de afiliados
- **Diseño responsive** (puedes cambiar el tamaño del navegador)

### Funcionalidades a destacar:
1. Autenticación segura con JWT
2. API REST completa
3. Interfaz moderna y profesional
4. Base de datos relacional
5. Sistema completo Frontend + Backend

---

## 📞 ¿NECESITAS AYUDA?

Si algo no funciona:
1. Lee los mensajes de error completos
2. Revisa esta guía paso a paso
3. Verifica el checklist de arriba
4. Consulta el README.md para más detalles

---

¡Todo listo para tu presentación de tesis! 🎉

**Desarrollado para**: Salud Vital - Obra Social  
**Proyecto de Tesis**: Medisoft  
**Stack**: React + PHP + MySQL
