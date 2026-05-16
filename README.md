# II Congreso Internacional de Educación para el Futuro - Landing Page

## 📋 Descripción del Proyecto

Landing page profesional para el **II Congreso Internacional de Educación para el Futuro 2026**, organizado por la Corporación Politécnico del Norte (POLINORTE) en Cartagena de Indias, Colombia.

El evento es una convocatoria internacional abierta que reúne investigadores, docentes y líderes educativos de América Latina para discutir innovación pedagógica y transformación educativa.

---

## 🎯 Características Principales

### 1. **Hero Section**

- Título impactante con animaciones de escala
- Badge con convocatoria internacional
- Tema del congreso: "Innovación, Transformación y Desafíos Globales del Siglo XXI"
- Banderas de 5 países participantes (Colombia, República Dominicana, Argentina, Venezuela, España)
- Información clave del evento:
  - Fechas: 6 y 7 de Junio 2026
  - Ubicación: Cartagena, Colombia
  - Modalidad: Presencial

### 2. **Contador Regresivo (Countdown)**

- Contador en tiempo real que muestra días, horas, minutos y segundos
- Actualización dinámica hasta la fecha del evento
- Animaciones suaves y responsivas

### 3. **Barra de Progreso de Cupos**

- Indicador visual del porcentaje de ocupación
- El porcentaje se calcula según la fecha actual y aumenta por semanas
- Parte desde un mínimo inicial y llega al 99% al cierre del evento
- Enlace rápido al formulario de inscripción

### 4. **Sección de Ubicación**

- Descripción de Cartagena como sede del evento
- Galerías de imágenes mosáico (izquierda y derecha)
- Destacados de la ciudad:
  - Escenario Icónico (Patrimonio de la Humanidad)
  - Excelente Conectividad
  - Hospitalidad Caribeña
  - Clima y Cultura

### 5. **Sección Acerca De**

- Presentación del congreso como espacio de transformación educativa
- Estadísticas clave:
  - 5+ países participantes
  - 18 conferencistas internacionales
  - 5 ejes temáticos
  - 2 días de congreso

### 6. **Objetivos del Congreso**

- Tres propósitos académicos principales
- Cards con iconografía e información detallada
- Énfasis en reflexión crítica, intercambio internacional y desarrollo docente

### 7. **Ejes Temáticos**

- 5 ejes temáticos del congreso con cards interactivas:
  1. Innovación Pedagógica y Transformación Digital
  2. Educación Inclusiva y Equidad Global
  3. Ciudadanía Global y Aprendizaje Intercultural
  4. El Docente como Agente de Cambio
  5. Desarrollo Socioemocional y Bienestar Educativo
- Cada card incluye tags descriptivos y efecto glow

### 8. **Carrusel de Conferencistas**

- 18 conferencistas internacionales
- Información por conferencista:
  - Avatar personalizado (SVG)
  - Nombre y país
  - Tema de presentación
  - Bandera del país
- Navegación con botones prev/next
- Indicadores de posición (dots)
- Autoplay opcional

### 9. **Línea de Tiempo Vertical (Timeline)**

- 6 fases de eventos importantes:
  1. Preinscripción y envío de resúmenes (18 Mar - 01 May)
  2. Revisión y veredicto de ponencias (30 Mar - 10 May)
  3. Inscripción de ponentes y pósters (30 Mar - 10 May)
  4. Publicación del programa final (30 May - 04 Jun)
  5. **Evento Principal** (6-7 Jun 2026)
  6. Emisión de certificados (16-20 Jun)
  7. Publicación de Memorias (04 Jul)
- Diseño alternante izquierda/derecha
- Card principal destacado para el evento

### 10. **Formulario de Inscripción (CTA)**

- Campos de información:
  - Nombre completo
  - WhatsApp
  - Correo electrónico
  - Nivel académico (Pregrado, Postgrado, Docente, Investigador)
  - País
  - Tipo de participación (Asistente, Ponente, Póster)
- Beneficios destacados de la participación
- Validación de formulario en el cliente

### 11. **Footer**

- Sección ORGANIZA: Logo de POLINORTE
- Sección APOYAN: Logos de instituciones aliadas (UPEL, UNEY, UCSD)
- Tratamiento visual homogéneo en los logos del footer para mejorar contraste sobre el fondo azul
- Icono web del footer reemplazado por un SVG externo para una mejor lectura visual
- Línea de Atención:
  - Botón WhatsApp con integración directa
  - Enlaces a sitio web oficial
  - Redes sociales (Instagram, Facebook)
- Créditos y copyright

### 12. **Flotante WhatsApp**

- Botón flotante en la esquina inferior derecha
- Enlace directo a WhatsApp con mensaje predeterminado
- Disponible en todas las páginas

---

## 📁 Estructura de Archivos

```
LANDING-POLINORTE-CARTAGENA-2026/
├── index.html                    # Página principal del landing
├── README.md                     # Este archivo
├── assets/
│   ├── css/
│   │   └── styles.css           # Estilos globales y responsivos
│   ├── img/
│   │   ├── CARTEGENA/           # Imágenes de Cartagena (12+ fotos)
│   │   ├── CONFERENCISTA/       # Avatares de los 18 conferencistas
│   │   ├── LOGOS/               # Logos de organizaciones
│   │   │   ├── LOGO_POLINORTE.svg
│   │   │   ├── LOGO_UPEL.svg
│   │   │   ├── LOGO_UNEY.svg
│   │   │   └── LOGO_UCSD.svg
│   │   └── speakers/            # Imágenes adicionales de ponentes
│   └── js/
│       └── interactive.js       # JavaScript interactivo
└── pages/
    └── admin.html               # (Página admin)
```

---

## 🎨 Estilos y Diseño

### Tipografía

- **Playfair Display**: Títulos principales (700, 900)
- **DM Sans**: Cuerpo de texto (300, 400, 500, 600)
- **Bebas Neue**: Acentos y destacados
- **Poppins**: Botones y etiquetas (600, 700, 800, 900)
- **Barlow Condensed**: Subtítulos (400, 600, 700, 800)

### Características CSS

- Diseño **fully responsive** (mobile, tablet, desktop)
- Animaciones suaves con reveal effects
- Gradientes y overlays decorativos
- Efecto glow en cards de temas
- Grid layout adaptativo
- Pseudo-elementos para decoración
- Ajustes visuales del footer para alinear etiquetas, limpiar separadores y normalizar el color de los SVG del bloque institucional

### Paleta de Colores

- Colores principales según marca POLINORTE
- Acentos gold/amarillo
- Gradientes azules y turquesas
- Fondo oscuro para contraste

---

## 💻 Funcionalidades JavaScript

### 1. **Contador Regresivo**

- Calcula tiempo restante hasta 6 de junio de 2026
- Actualiza cada segundo
- Formato: DD:HH:MM:SS

### 2. **Barra de Progreso Dinámica**

- Calcula la ocupación según la fecha actual
- Aumenta el porcentaje semana a semana desde la preinscripción hasta el evento
- Se fija en 99% al llegar a la fecha final

### 3. **Carrusel de Conferencistas**

- Navegación manual (botones prev/next)
- Autoplay (opcional)
- Indicadores de posición
- Transiciones suaves

### 4. **Formulario de Inscripción**

- Validación en cliente
- Captura de datos de participantes
- Integración con backend (endpoint configurado)

### 5. **Efectos Reveal**

- Animaciones de entrada al hacer scroll
- Escala y desvanecimiento
- Mejora la experiencia visual

### 6. **Mantenimiento del Código**

- Limpieza de reglas CSS vacías/no utilizadas en el footer
- Refactor visual sin borrar ni reemplazar imágenes del landing
- Conservación de la estructura de assets existente

### 6. **Navegación Suave**

- Enlaces anchor (#home, #location, etc.)
- Scroll suave entre secciones

---

## 🌐 Integración Externa

### Recursos CDN

- **Google Fonts**: Tipografías personalizadas
- **Font Awesome 4.5**: Iconografía
- **Flag CDN**: Banderas de países dinámicas

### APIs Integradas

- **WhatsApp Business API**: Enlace directo a conversaciones
- Formulario de contacto (backend por configurar)

---

## 📱 Responsividad

La página está optimizada para:

- **Móviles**: < 768px (vertical, single column)
- **Tablets**: 768px - 1024px (two columns en secciones)
- **Desktop**: > 1024px (full layout con galerías y grids)

Media queries en CSS:

- Ajuste de tamaños de fuente
- Reorganización de grids
- Ocultación/mostrado de elementos
- Optimización de imágenes

---

## 🚀 Cómo Usar

### 1. Clonar o descargar

```bash
git clone [repository-url]
cd LANDING-POLINORTE-CARTAGENA-2026
```

### 2. Abrir en navegador

- Simplemente abre `index.html` en tu navegador
- No requiere servidor local para funcionar
- Compatible con Chrome, Firefox, Safari, Edge (versiones recientes)

### 3. Personalización

- **Imágenes**: Reemplaza archivos en `assets/img/`
- **Textos**: Edita contenido en `index.html`
- **Estilos**: Modifica `assets/css/styles.css`
- **Lógica**: Actualiza `assets/js/interactive.js`

---

## 🔧 Configuración

### Contador Regresivo

En `interactive.js`, ajusta la fecha objetivo:

```javascript
const eventDate = new Date("2026-06-06T08:00:00").getTime();
```

### Barra de Progreso

La barra ya no usa un porcentaje fijo en `index.html`. Ahora se controla desde `assets/js/interactive.js` con estos parámetros:

```javascript
const PROGRESS_BAR_START_DATE = new Date("2026-03-18T00:00:00");
const PROGRESS_BAR_END_DATE = new Date("2026-06-07T23:59:59");
const PROGRESS_BAR_MIN_PCT = 25;
const PROGRESS_BAR_MAX_PCT = 99;
```

- `PROGRESS_BAR_START_DATE`: fecha desde la cual comienza el aumento
- `PROGRESS_BAR_END_DATE`: fecha límite en la que la barra queda en 99%
- `PROGRESS_BAR_MIN_PCT`: porcentaje mínimo mostrado antes del inicio
- `PROGRESS_BAR_MAX_PCT`: tope máximo de ocupación

Si quieres mover el comportamiento, cambia esas fechas en `interactive.js` y la barra se recalculará automáticamente.

### Botón WhatsApp

Modifica el número en footer y flotante:

```html
href="https://wa.me/573145720010"
```

---

## 📊 SEO y Meta Datos

- **Title**: II Congreso Internacional de Educación Para el Futuro
- **Meta Viewport**: Responsive design
- **Charset**: UTF-8
- **Lang**: es (Spanish)

**Recomendaciones para mejorar SEO:**

- Añadir meta description
- Implementar Open Graph para redes sociales
- Crear sitemap.xml
- Añadir schema.org structured data

---

## ✅ Checklist de Funcionalidades Completadas

- ✅ Diseño responsive completo
- ✅ Animaciones y efectos visuales
- ✅ Contador regresivo funcional
- ✅ Carrusel de conferencistas
- ✅ Galería de imágenes de Cartagena
- ✅ Línea de tiempo interactiva
- ✅ Formulario de inscripción
- ✅ Integración WhatsApp
- ✅ Footer con redes sociales
- ✅ Botón flotante
- ✅ Tipografía personalizada
- ✅ Paleta de colores coherente
- ✅ Optimización de carga

---

## 🎬 Próximos Pasos (Recomendaciones)

1. **Backend**: Configurar endpoint para recibir datos del formulario
2. **Analytics**: Implementar Google Analytics
3. **PWA**: Convertir a Progressive Web App
4. **Optimización**: Comprimir imágenes y minificar CSS/JS
5. **Performance**: Implementar lazy loading para imágenes
6. **Accesibilidad**: Mejorar ARIA labels y contraste
7. **Testing**: Pruebas en navegadores antiguos
8. **Hosting**: Desplegar en servidor (Netlify, Vercel, etc.)

---

## 📝 Notas Técnicas

- **Versión HTML**: HTML5 DOCTYPE
- **Navegadores soportados**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Tamaño total**: ~2-3MB (sin comprimir imágenes)
- **Performance**: Carga en < 3s (conexión 3G)

---

## 📧 Contacto y Soporte

**Organizador**: Corporación Politécnico del Norte (POLINORTE)  
**WhatsApp**: +57 314 572 0010  
**Sitio Web**: https://www.polinorte.edu.co  
**Instagram**: @politecnicodelnorte  
**Facebook**: /politecnicodelnorte

---

## 📄 Licencia

© 2026 Corporación Politécnico del Norte. Todos los derechos reservados.
