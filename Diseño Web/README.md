# Destapaciones Express - Página Web Estática

Página web estática profesional para emprendimiento de destapación de cloacas y servicios de plomería. Diseño responsive mobile-first, elegante y enfocado en conversión mediante WhatsApp.

## 🚀 Características

- ✅ **Diseño Responsive (Mobile First)**: Optimizado para todos los dispositivos
- ✅ **Totalmente estático**: HTML5 + CSS3 + JavaScript vanilla
- ✅ **Sin base de datos**: No requiere servidor ni backend
- ✅ **Código semántico y bien organizado**
- ✅ **Integración completa con WhatsApp**
- ✅ **Diseño elegante y profesional**
- ✅ **SEO básico optimizado**
- ✅ **Accesibilidad mejorada**

## 📁 Estructura del Proyecto

```
/
├── index.html          # Página principal
├── styles.css          # Estilos CSS (mobile first)
├── script.js           # JavaScript para interacciones
└── README.md          # Este archivo
```

## 🎨 Tecnologías Utilizadas

- **HTML5**: Estructura semántica
- **CSS3**: Diseño responsive con CSS Grid y Flexbox
- **JavaScript**: Interacciones simples (sin dependencias)
- **Google Fonts**: Tipografía Inter
- **Unsplash**: Imágenes de portada (vía URL)

## 📱 Secciones Incluidas

1. **Encabezado (Header)**: Logo, navegación y botón WhatsApp
2. **Hero / Inicio**: Imagen de portada con CTA principal
3. **Nuestros Servicios**: 6 servicios en tarjetas
4. **Zonas de Servicio**: Áreas de cobertura
5. **Preguntas Frecuentes (FAQ)**: Acordeón desplegable
6. **Sobre Nosotros / Contacto**: Información del emprendimiento
7. **Pie de Página (Footer)**: Información adicional
8. **Botón Flotante WhatsApp**: Siempre visible

## ⚙️ Personalización

### 1. Cambiar número de WhatsApp

Busca y reemplaza todas las instancias de `5491112345678` por tu número de WhatsApp (sin espacios ni caracteres especiales):

```html
<!-- Formato: 549 + código de país + número -->
https://wa.me/5491112345678
```

**Ejemplo para Argentina:**
- Número: 11 1234-5678
- Formato para WhatsApp: `5491112345678`

### 2. Cambiar nombre del emprendimiento

Edita las siguientes líneas en `index.html`:

```html
<!-- Línea ~40 -->
<h1>Destapaciones Express</h1>

<!-- Línea ~41 -->
<span class="tagline">Servicio Profesional 24hs</span>

<!-- Línea ~10 (título de la página) -->
<title>Destapaciones Express - Destapación de Cloacas 24hs</title>
```

### 3. Modificar colores

Edita las variables CSS en `styles.css` (líneas ~10-20):

```css
:root {
  --color-primary: #0066cc;        /* Color principal (azul) */
  --color-primary-dark: #0052a3;   /* Azul oscuro */
  --color-secondary: #25D366;      /* Verde WhatsApp */
  /* ... más colores */
}
```

### 4. Cambiar imagen de hero

Reemplaza la URL de la imagen en `index.html` (línea ~144) o en `styles.css`:

**Opción 1 - En HTML:**
```html
<div class="hero" style="background-image: url('tu-imagen.jpg');">
```

**Opción 2 - En CSS (línea ~247):**
```css
.hero {
  background-image: url('https://images.unsplash.com/...');
}
```

**Sugerencias de imágenes:**
- Unsplash: `https://images.unsplash.com/photo-[id]?w=1920&q=80`
- Pexels: Similar formato
- Imágenes locales: Guarda en carpeta `images/` y usa rutas relativas

### 5. Personalizar servicios

Edita las tarjetas de servicios en `index.html` (sección `#servicios`). Cada tarjeta incluye:
- Ícono SVG
- Título
- Descripción
- Enlace a WhatsApp

### 6. Modificar zonas de servicio

Edita la sección `#zonas` en `index.html` para actualizar las zonas de cobertura.

### 7. Actualizar preguntas frecuentes

Modifica la sección `#faq` en `index.html`. El acordeón funciona automáticamente mediante JavaScript.

### 8. Cambiar información de contacto

Edita la sección `#sobre-nosotros` con tu información real:
- Teléfono
- Email
- Descripción del emprendimiento

## 🚀 Cómo Usar

### Opción 1: Abrir directamente

1. Descarga todos los archivos
2. Abre `index.html` en tu navegador
3. ¡Listo!

### Opción 2: Servidor local (recomendado)

**Con Python 3:**
```bash
python -m http.server 8000
```

**Con Node.js (http-server):**
```bash
npx http-server
```

Luego visita `http://localhost:8000`

### Opción 3: Subir a hosting

Puedes subir todos los archivos a cualquier hosting estático:
- **Netlify**: Arrastra la carpeta
- **Vercel**: Conecta tu repositorio
- **GitHub Pages**: Activa en configuración
- **Cualquier hosting**: Sube los archivos vía FTP

## 📝 Mensajes de WhatsApp Pre-configurados

Los botones incluyen mensajes pre-configurados:

- **Botón principal**: "Hola, necesito un servicio de destapación urgente"
- **Servicios**: Mensajes específicos por servicio
- **Zonas**: "Hola, quiero saber si atienden en mi zona"
- **Contacto**: "Hola, quiero más información"

Puedes personalizar estos mensajes editando el parámetro `text=` en los enlaces `https://wa.me/...`

## 🎯 Optimizaciones Recomendadas

### Imágenes

1. **Comprimir imágenes**: Usa herramientas como TinyPNG o Squoosh
2. **Formatos modernos**: Considera WebP para mejor compresión
3. **Tamaños responsivos**: Implementa `srcset` si usas imágenes locales

### Rendimiento

1. **Minificar CSS/JS**: Usa herramientas online antes de producción
2. **Caché del navegador**: Configura headers de caché en el servidor
3. **CDN para fuentes**: Las fuentes de Google ya están optimizadas

### SEO

1. **Meta descripción**: Ya incluida, personaliza si lo deseas
2. **Títulos únicos**: Ya configurado
3. **Alt text en imágenes**: Agrega si usas imágenes locales
4. **Sitemap.xml**: Crea uno si subes a producción
5. **Google Analytics**: Agrega el código si lo necesitas

## 🌐 Navegadores Compatibles

- Chrome/Edge (últimas 2 versiones)
- Firefox (últimas 2 versiones)
- Safari (últimas 2 versiones)
- Opera (últimas 2 versiones)
- Navegadores móviles (iOS Safari, Chrome Mobile)

## 📞 Soporte

Para personalización adicional o dudas:
1. Revisa los comentarios en el código
2. Consulta la documentación de HTML5/CSS3
3. Verifica la consola del navegador para errores

## 📄 Licencia

Este código es de libre uso para proyectos personales o comerciales. Puedes modificarlo según tus necesidades.

## ✨ Características Técnicas

- **Mobile First**: Diseño optimizado primero para móviles
- **Breakpoints**: 768px (tablet), 1024px (desktop)
- **Accesibilidad**: ARIA labels, navegación por teclado
- **Smooth Scroll**: Scroll suave entre secciones
- **Intersection Observer**: Animaciones al hacer scroll
- **CSS Variables**: Fácil personalización de colores
- **SVG Icons**: Iconos vectoriales escalables
- **Sin dependencias**: JavaScript vanilla puro

## 🔧 Próximas Mejoras Opcionales

- Formulario de contacto (requiere backend)
- Chat en vivo
- Sistema de reservas/citas
- Galería de trabajos realizados
- Testimonios de clientes
- Integración con Google Maps
- Blog/noticias

---

**¡Listo para usar!** Solo personaliza la información y está todo listo para publicar. 🚀



