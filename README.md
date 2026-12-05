# Calculadora de Porcentaje

Sitio web estático en español con tres calculadoras de porcentaje:

1. ¿Cuánto es X% de Y?
2. ¿Qué porcentaje es X de Y?
3. ¿Cuál es el aumento o reducción porcentual de X a Y?

## Estructura de archivos

- `index.html` — página principal con las tres calculadoras, etiquetas SEO y Schema.org
- `style.css` — estilos puros (sin frameworks), diseño mobile-first
- `script.js` — lógica de cálculo en español, validación de entradas
- `README.md` — este archivo

## Cómo usar

1. Abre la carpeta del proyecto.
2. Abre `index.html` directamente en cualquier navegador web (funciona con `file://`).
3. No se necesita servidor, instalación ni conexión a internet.

## Requisitos técnicos

- HTML5 semántico
- CSS puro (sin frameworks como Bootstrap o Tailwind)
- JavaScript vanilla (sin librerías ni build step)
- Accesible: etiquetas `<label>`, `aria-label`, `role="alert"` y regiones `aria-live`
- Responsive: funciona en móviles, tablets y escritorio

## Personalización

- Colores principales: edita las variables CSS al inicio de `style.css` (`--color-primary`, `--color-text`, etc.)
- Textos: todo el contenido está en español dentro de `index.html`
- Enlaces del pie de página: los enlaces en `<footer>` son placeholders (`#`) para futuras herramientas
