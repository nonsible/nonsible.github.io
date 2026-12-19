# Web de Nonsible

Este repositorio contiene el sitio Docusaurus de [Nonsible](https://nonsible.github.io/).
Las guías de inicio rápido se mantienen en el [repositorio principal](https://github.com/nonsible/nonsible).

## Desarrollo local

Con Node.js 22, ejecuta:

```bash
npm ci
npm start
```

Para validar cambios antes de abrir una PR:

```bash
npm run typecheck
npm run build
```

El lockfile fija las dependencias del sitio. Las reglas `overrides` de
`package.json` mantienen versiones transitivas corregidas mientras Docusaurus
y sus plugins sigan seleccionando versiones afectadas. Al actualizar Docusaurus,
revisa si se pueden quitar y vuelve a ejecutar `npm audit` y el build.

## GitHub Pages

En **Settings → Pages → Build and deployment**, selecciona **GitHub Actions**
como fuente de publicación. Es un ajuste del repositorio que se configura una vez.

El workflow **Website** valida las pull requests. Al actualizar `main`, publica
el directorio generado `build/` y verifica que la portada pública coincida con
el HTML de esa compilación. También se puede ejecutar manualmente desde
**Actions → Website → Run workflow**, seleccionando `main`.
