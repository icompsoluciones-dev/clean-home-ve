# Clean Home Ve — Landing page

Landing page estática para **Clean Home Ve**, una tienda de productos de limpieza ubicada en Los Teques, Estado Miranda, Venezuela.

El sitio presenta los beneficios de la marca, categorías de productos, enlaces directos a WhatsApp, redes sociales, ubicación en Google Maps y datos básicos de SEO.

## Vista previa

No requiere instalar dependencias ni ejecutar un proceso de compilación.

### Abrir directamente

Abre `index.html` en el navegador.

### Ejecutar con un servidor local

Desde la carpeta del proyecto:

```powershell
python -m http.server 8080
```

Después abre `http://localhost:8080`.

## Archivos del proyecto

```text
clean_home_ve_landing/
├── index.html            # Estructura y contenido del sitio
├── css/
│   └── styles.css        # Estilos principales y diseño adaptable
├── js/
│   └── script.js         # Configuración, WhatsApp, mapa y analítica
├── assets/
│   ├── logo-clean-home.svg
│   ├── logo-clean-home.png
│   ├── favicon.svg
│   ├── favicon.ico
│   ├── favicon-32.png
│   └── apple-touch-icon.png
└── README.md
```

## Configuración

Los datos editables se encuentran al inicio de `js/script.js`, dentro de `window.CONFIG`:

| Campo | Descripción |
| --- | --- |
| `brand` | Nombre visible de la marca. |
| `phone` | Número de teléfono internacional. |
| `whatsapp` | Número usado para crear los enlaces de WhatsApp. Puede incluir `+`. |
| `instagram` | URL completa de Instagram. |
| `facebook` | URL completa de Facebook. |
| `tiktok` | URL completa de TikTok. |
| `youtube` | URL completa de YouTube. |
| `mapsUrl` | Enlace compartido de Google Maps que se abre al hacer clic. |
| `gtmId` | ID de Google Tag Manager, por ejemplo `GTM-XXXXXXX`. Déjalo vacío para desactivarlo. |
| `ga4Id` | Campo reservado para una futura integración de Google Analytics 4. |
| `siteUrl` | Dominio público usado como referencia para la URL canónica. |
| `email` | Correo de contacto reservado para ampliar el sitio. |
| `address` | Dirección o área usada para generar el mapa embebido. |

Ejemplo:

```js
window.CONFIG = {
  brand: "Clean Home Ve",
  phone: "+584248878736",
  whatsapp: "+584248878736",
  instagram: "https://instagram.com/cleanhome_ve",
  facebook: "",
  tiktok: "",
  youtube: "",
  mapsUrl: "https://maps.app.goo.gl/FYMaYVAMmpH2QVgd9",
  gtmId: "",
  ga4Id: "",
  siteUrl: "https://www.cleanhomeve.com/",
  email: "",
  address: "Los Teques, Estado Miranda, Venezuela"
};
```

Para ocultar una red social, deja su configuración como una cadena vacía (`""`).

## WhatsApp

Todos los enlaces de WhatsApp se generan automáticamente a partir de `CONFIG.whatsapp`.

- Los botones principales usan un mensaje general.
- Las tarjetas de categoría envían mensajes específicos.
- Los enlaces usan `https://wa.me/` con el número convertido a dígitos.

Antes de publicar, verifica que el número incluya el código de país y esté registrado en WhatsApp.

## Mapa y ubicación

La ubicación del mapa se genera a partir de `CONFIG.address`.

Si dispones de un código de inserción específico de Google Maps, reemplaza el valor generado en el elemento `iframe#mapFrame` dentro de `index.html`:

```html
<iframe
  class="mapframe"
  id="mapFrame"
  title="Mapa de ubicación de Clean Home Ve"
  loading="lazy"
  src="URL_DE_INCRUSTACION_DE_GOOGLE_MAPS"
></iframe>
```

## SEO y analítica

La página incluye:

- Título y metadescripción.
- URL canónica.
- Datos Open Graph y Twitter Card.
- Datos estructurados `Store` mediante JSON-LD.
- Color de tema y diseño adaptable para móviles.

Antes de publicar:

1. Sustituye el dominio de ejemplo por el dominio definitivo.
2. Actualiza el título, la descripción y los datos de la empresa si cambian.
3. Usa una URL absoluta para la imagen Open Graph.
4. Verifica que el logotipo y la ubicación sean los definitivos.
5. Agrega el ID real de Google Tag Manager en `gtmId`, si corresponde.

La integración de GA4 aún no está implementada; `ga4Id` está reservado para uso futuro.

## Publicación

Puedes publicar el sitio en cualquier hosting estático. Sube al menos:

- `index.html`
- `css/styles.css`
- `js/script.js`
- `assets/`

Algunos servicios de publicación pueden conservar el repositorio completo sin ningún problema, ya que no existe configuración de compilación.

Después de publicar, verifica en una conexión móvil:

- Los enlaces de WhatsApp.
- El menú adaptable.
- El mapa y el enlace a Google Maps.
- Las redes sociales.
- Los metadatos y la URL canónica.
