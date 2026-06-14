# Mini-SPA_M6L5

# 🌿 Huerto El Alba - Mini SPA con Vue Router

Mini aplicación de una sola página (SPA) desarrollada con **Vue 3** y **Vue Router 4** para practicar rutas estáticas, rutas dinámicas con `props: true`, redirecciones y alias.

## 📁 Estructura del proyecto
src/
├── main.js # Punto de entrada
├── App.vue # Componente raíz (menú + router-view)
├── router/
│ └── index.js # Configuración de rutas
└── views/
├── Home.vue # Página de inicio (/)
├── Catalog.vue # Catálogo de productos (/catalog)
├── Product.vue # Detalle de producto (/product/:id)
└── About.vue # Página "Acerca de" (/about y /acerca)


## Tecnologías utilizadas

- **Vue 3** (Composition API con `<script setup>`)
- **Vue Router 4**
- **Vite** (entorno de desarrollo y bundler)
- HTML5, CSS3

##  GitHub

https://github.com/NelDurv/MINI-SPA

https://github.com/NelDurv/MINI-SPA/commit/adf7be0282e01396d9b1185cc9a09baf146d55c8



##  Desarrollo y ejecución

```bash
# Instalar dependencias
npm install

# Levantar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

Rutas implementadas
Ruta	Descripción
/	Página de bienvenida
/catalog	Lista de 3 productos con enlaces al detalle
/product/:id	Detalle de producto (el ID se pasa como prop)
/inicio	Redirige automáticamente a /
/about	Página informativa
/acerca	Alias de /about (mismo contenido)


 Características destacadas
Uso de <router-link> para navegación declarativa.

Vista dinámica Product.vue recibe id como prop (props: true en el router).

Redirección simple sin lógica adicional.

Alias funcional (ruta /acerca).

 Prueba manual
Abre http://localhost:5173 (o el puerto que indique Vite).

Navega usando los enlaces del menú.

Escribe /inicio en la barra de direcciones → serás redirigido a /.

Ve a /catalog, haz clic en un producto → verás el detalle con el id en la URL.
