# Funkoshop · Tienda de coleccionables con Node.js

Tienda online de figuras coleccionables hecha con Node.js, Express y vistas EJS. Tiene catálogo, registro e inicio de sesión de usuarios, y un panel de administración protegido.

![Tienda](docs/capturas/tienda.png)

## Funcionalidades

- Inicio con slider de últimos lanzamientos
- Catálogo de productos y página de detalle de cada uno
- Registro de usuarios con validación de contraseña repetida y email único
- Inicio de sesión con sesiones de Express
- Contraseñas guardadas con hash (bcrypt), nunca en texto plano
- Panel de administración solo para usuarios administradores, con listado de productos y formularios de alta y edición
- Página de error 404 personalizada

## Tecnologías

| Uso | Herramienta |
|---|---|
| Servidor | Node.js + Express |
| Vistas | EJS con parciales (encabezado, pie, slider) |
| Sesiones | express-session |
| Seguridad | bcryptjs |
| Datos | Archivos JSON (productos y usuarios) |
| Frontend | HTML, CSS, JavaScript, Glide.js |

## Arquitectura (MVC)

```
app.js              Configuración del servidor, sesiones y rutas
src/routes/         Rutas por sección: main, shop, auth y admin
src/controllers/    Lógica de cada sección
src/models/         Acceso a los datos de productos
src/views/          Vistas EJS y parciales reutilizables
src/data/           Productos y usuarios en JSON
public/             CSS, imágenes y scripts del navegador
```

## Cómo ejecutarlo

Necesitás [Node.js](https://nodejs.org/) 18 o superior.

```bash
git clone https://github.com/Leonelfarias/Funkoshop
cd Funkoshop
npm install
npm start
```

Abrí `http://localhost:4000` en el navegador. Para desarrollo, `npm run dev` reinicia el servidor solo al guardar cambios.

### Usuarios de prueba

| Rol | Email | Contraseña |
|---|---|---|
| Administrador | `admin@funkoshop.com` | `demo1234` |
| Cliente | `cliente@funkoshop.com` | `demo1234` |

## Panel de administración

![Panel de administración](docs/capturas/admin.png)

## Próximos pasos

- Carrito de compras
- Guardar las altas, ediciones y bajas de productos del panel de administración
- Pasar los datos de JSON a una base de datos

## Autor

**Leonel Farias** · Analista de Sistemas
[LinkedIn](https://www.linkedin.com/in/leonel-farias) · [GitHub](https://github.com/Leonelfarias)
