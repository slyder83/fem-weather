# FEM Weather

Aplicación web del clima construida con HTML, CSS y JavaScript siguiendo el tutorial de Coder Coder Builds, con varias mejoras y correcciones.

## Características

- Búsqueda de localizaciones (Nominatim / OpenStreetMap)
- Datos meteorológicos actuales, diarios (7 días) y por horas (24 h) mediante Open‑Meteo
- Selector de unidades (°C/°F) con actualización de valores y etiquetas
- Accesibilidad básica: enlaces de salto, labels ocultos y estados de foco
- Fuentes personalizadas (DM Sans, Bricolage Grotesque)
- Rutas relativas para funcionar en subcarpetas (XAMPP o server estático)

## Estructura del proyecto

```
/ (raíz)
├─ index.html
├─ css/
│  └─ styles.css
├─ js/
│  └─ script.js
└─ assets/
   ├─ images/
   └─ fonts/
```

## Requisitos

- Navegador moderno (soporte de `@layer` CSS y anidado moderno)
- Conexión a Internet (APIs de Nominatim y Open‑Meteo)

## Instalación y uso

- Opción rápida (servidor simple):
	1. Abre una terminal en la carpeta del proyecto.
	2. Inicia un servidor local:
		- Python 3: `python3 -m http.server 5500`
	3. Visita `http://localhost:5500/` en tu navegador.

- Opción XAMPP:
	1. Copia la carpeta `fem-weather` dentro de `htdocs`.
	2. Accede a `http://localhost/fem-weather/`.

## Configuración de APIs

- Geocodificación: Nominatim (OpenStreetMap)
	- Endpoint: `https://nominatim.openstreetmap.org/search`

- Meteorología: Open‑Meteo
	- Endpoint: `https://api.open-meteo.com/v1/forecast`
	- Se solicitan datos actuales, diarios y por horas con unidades según el selector.

## Notas de accesibilidad

- Se incluyen `skip link`, `label` oculto para el buscador y para el selector de unidades, y estilos de foco.
- Revisa contraste y tamaños en tus dispositivos/temas.

## Cambios recientes

- Refactor: normalización de unidades usando `current_units` de Open‑Meteo (sin `replace` frágiles).
- Refactor: mejor parseo de ubicación (fallbacks para `city`, `town`, `village`, etc.).
- Fix: renombrado `addDialyElement` → `addDailyElement` y actualizaciones de uso.
- UX: búsqueda al presionar Enter en el input de búsqueda.

## Limitaciones y próximos pasos

- Manejo de unidades: ya funcional; puede refactorizarse para evitar transformaciones frágiles de etiquetas.
- Manejo de errores UI: actualmente los errores se registran en consola; se puede añadir feedback visual.
- Cumplimiento de límites de tasa: las APIs externas pueden limitar peticiones; considera caching o debounce.

## Créditos

- Tutorial: [Build a Weather App with HTML, CSS, & JS](https://www.youtube.com/watch?v=jBE_Oj2FK4E) por [Coder Coder Builds](https://www.youtube.com/@codercoderbuilds)
- Tipografías:
	- DM Sans: https://gwfh.mranftl.com/fonts/dm-sans?subsets=latin
	- Bricolage Grotesque: https://gwfh.mranftl.com/fonts/bricolage-grotesque?subsets=latin

## Licencia

Este proyecto se distribuye bajo la licencia MIT.

---

## 👤 Sobre el autor

**Roberto Ceñera**  
Desarrollador Web Full-Stack | Graduado en DAW por UAX  
📍 Santoña, Norte de España

- Portfolio: https://portfolio-five-steel-52.vercel.app/
- LinkedIn: https://www.linkedin.com/in/rcenegar
- GitHub: https://github.com/slyder83
- Contacto: rcenegar@gmail.com

Apasionado por la automatización, los sistemas autoalojados y el aprendizaje continuo. ¡Gracias por visitar este proyecto!