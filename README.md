<p align="center">
  <br>
  <img width="400" src="./src/img/logo.png" alt="PiruBoilerplateHbs Logo">
  <br>
  <br>
</p>

# PiruBoilerplateHbs

Plantilla base moderna para proyectos web estáticos construida con **Webpack 5**, **Handlebars**, **Bootstrap 5**, **Sass** y **FontAwesome 7**.

## Características

- **Webpack 5** con servidor de desarrollo en vivo (`webpack-dev-server`), source maps y minificación para producción.
- **Handlebars** con layouts reutilizables, parciales y componentes HTML.
- **Bootstrap 5.3** con soporte nativo para modo **Claro**, **Oscuro** y **Automático** (`data-bs-theme` + persistencia en `localStorage`).
- **Sass (Dart Sass)** con arquitectura modular usando `@use`, **PostCSS** y **Autoprefixer**.
- **FontAwesome 7** integrado directamente en el bundle de estilos.
- **Babel 8** para escribir JavaScript moderno ES6+.
- Salida organizada en `dist/` con todos los recursos agrupados en `dist/assets/`.

## Requisitos

- **Node.js** v20 o superior
- **pnpm** (recomendado) o npm

## Modo de uso

1. Clona o haz un fork de este repositorio:
   ```bash
   git clone https://github.com/pirulug/PiruBoilerplateHbs.git
   cd PiruBoilerplateHbs
   ```
2. Instala las dependencias:
   ```bash
   pnpm install
   ```
3. Inicia el servidor de desarrollo (puerto `6971` con recarga en vivo):
   ```bash
   pnpm start
   ```
4. Compila los archivos para producción en `dist/`:
   ```bash
   pnpm build
   ```

### Scripts disponibles

- `pnpm start`: levanta `webpack-dev-server` con recarga automática.
- `pnpm build`: genera el bundle optimizado para producción en `dist/`.
- `pnpm watch`: compila en modo observación ante cambios.
- `pnpm beautify`: formatea los archivos HTML generados en `dist/`.

## Estructura del proyecto

```text
src/
├── fonts/              # Fuentes estáticas (copiadas a dist/assets/fonts)
├── img/                # Imágenes (copiadas a dist/assets/img)
├── js/
│   ├── app.js          # Punto de entrada principal JS
│   └── modules/        # Módulos JS (bootstrap.js, theme.js)
├── libs/               # Librerías estáticas (copiadas a dist/assets/libs)
├── scss/
│   ├── app.scss        # Punto de entrada principal SCSS (@use)
│   ├── 1-variables/
│   ├── 2-mixins/
│   ├── 3-components/
│   ├── 4-layout/
│   ├── 5-utilities/
│   ├── 6-vendor/
│   └── 7-hacks/
└── views/
    ├── pages/          # Cada archivo .hbs genera un .html en dist/
    └── partials/
        ├── components/ # Componentes reutilizables
        ├── includes/   # Meta, nav, header y footer
        └── layouts/    # Plantillas base (main.hbs)
```

### Salida compilada (`dist/`)

```text
dist/
├── index.html
├── about.html
└── assets/
    ├── css/app.css
    ├── fonts/
    ├── img/
    ├── js/app.js
    └── libs/
```

## Licencia

Distribuido bajo la licencia [MIT](./LICENSE).
