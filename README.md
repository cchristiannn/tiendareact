# TiendaReact · Proyecto final Talento Tech

Tienda online de componentes y accesorios de PC hecha con **React + Vite**, **Firebase (Firestore y Authentication)** y **React Router**.

## Funcionalidades

- **Inicio**: productos en oferta (consulta Firestore con `where("oferta", "==", true)`).
- **Productos**: catálogo completo leído de Firestore.
- **Nosotros**: equipo leído de la colección `equipo` de Firestore.
- **Carrito** (Context API): agregar desde la card, sumar/restar, eliminar, vaciar, respeta el stock, se guarda en `localStorage` y acepta cupones.
- **Autenticación** (Context API + Firebase Auth): registro, login, logout y rutas protegidas (`/perfil` y `/admin`).
- **Panel de gestión** (`/admin`, solo administrador):
  - Productos: alta y edición con validaciones, listado con botones **Editar** y **Eliminar**.
  - Cupones: **crear** y **eliminar**.
- Indicadores de carga (spinner) y mensajes de error si falla la comunicación con Firebase.
- Diseño responsivo con `display: flex` y `flex-wrap: wrap`.

## Requisitos

- Node.js 20 o superior
- Una cuenta de Google para crear el proyecto de Firebase (gratis)

## Instalación y ejecución local

```bash
npm install
cp .env.example .env.local     # en Windows: copy .env.example .env.local
# completar .env.local con los datos de Firebase (ver abajo)
npm run dev
```

La app queda en `http://localhost:5173`.

Otros comandos: `npm run build` (genera `dist/`), `npm run preview`, `npm run lint`.

## Configurar Firebase

1. Entrá a <https://console.firebase.google.com> y creá un proyecto.
2. **Authentication → Sign-in method**: habilitá **Correo electrónico/contraseña**.
3. **Firestore Database → Crear base de datos** (modo producción, cualquier región).
4. **Configuración del proyecto → Tus apps → Web (`</>`)**: registrá la app y copiá los valores de `firebaseConfig` en `.env.local`:

   ```
   VITE_FIREBASE_API_KEY=...
   VITE_FIREBASE_AUTH_DOMAIN=...
   VITE_FIREBASE_PROJECT_ID=...
   VITE_FIREBASE_STORAGE_BUCKET=...
   VITE_FIREBASE_MESSAGING_SENDER_ID=...
   VITE_FIREBASE_APP_ID=...
   VITE_ADMIN_EMAILS=admin@tiendareact.com
   ```

5. **Firestore → Reglas**: pegá el contenido de [`firestore.rules`](./firestore.rules) (cambiá el email por el del admin) y publicá.

### Crear el usuario administrador

1. Con la app corriendo, andá a **Registrarse** y creá una cuenta con el mismo email que pusiste en `VITE_ADMIN_EMAILS` (y en `firestore.rules`).
2. Al iniciar sesión aparece el menú **Gestión** (`/admin`).
3. Ese email y su contraseña son el “Usuario Admin y clave” que se entrega en el Aula Virtual.

### Cargar datos de ejemplo

Con el admin logueado, en **Gestión**:

- pestaña **Productos** → botón **Cargar productos de ejemplo** (aparece si la colección está vacía);
- pestaña **Equipo** → **Cargar equipo de ejemplo**.

### Colecciones de Firestore

| Colección   | Campos                                                          |
|-------------|-----------------------------------------------------------------|
| `productos` | `nombre`, `precio`, `stock`, `categoria`, `urlImagen`, `oferta` |
| `cupones`   | `codigo` (id del documento), `descuento` (% entero)             |
| `equipo`    | `nombre`, `email`, `puesto`, `foto`                             |

## Validaciones del formulario de productos

- Nombre obligatorio (mínimo 3 caracteres).
- Precio obligatorio y mayor a 0.
- Stock entero mayor o igual a 0.
- Categoría obligatoria.
- Imagen: URL web (`https://.../imagen.webp`) o ruta local (por ejemplo `/images/imagen.jpeg`, con el archivo en `public/images/`).
- En el carrito la cantidad nunca puede superar el stock disponible.

## Deploy (Netlify o Vercel)

1. Subí el proyecto a GitHub (el archivo `.env.local` **no** se sube).
2. Importá el repositorio en Netlify o Vercel.
   - Build command: `npm run build`
   - Output directory: `dist`
3. Cargá en el panel del servicio las mismas variables `VITE_*` del `.env.local`.
4. En Firebase → Authentication → Settings → **Dominios autorizados**, agregá el dominio que te dio Netlify/Vercel.

La navegación con React Router en recargas ya está resuelta con `public/_redirects` (Netlify) y `vercel.json` (Vercel).

## Estructura

```
src/
├── Componentes/   Layout, CatalogoItem, Equipo, Formulario, Admin, Auth, Comunes
├── Paginas/       Inicio, Productos, Nosotros, Carrito, Login, Registro, Perfil, Admin
├── context/       AuthContext y CarritoContext (provider + hook)
├── services/      Acceso a Firestore (productos, cupones, equipo)
├── firebase/      Inicialización de Firebase
├── utils/         Validaciones y formato de precios
└── data/          Datos de ejemplo para cargar en Firestore
```
