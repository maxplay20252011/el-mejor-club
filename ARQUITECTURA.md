# Arquitectura

El juego es **un solo HTML** generado a partir de módulos en `src/`.

```
src/*.js, tema.css, shell.html  ──python3 src/build.py──▶  volvete-dirigente.html  (+ sw.js, tools/prueba.html)
```

## Orden de los módulos (`src/build.py`)
`paises → nombres → eventos → eventos2 → i18n → i18n_es → crest → clubes → jugadores → liga → temporada → camiseta → visual → [i18n_xx, sim_xx, ev_xx_1..4 por idioma] → i18n_extra → juego → ui2 → extras → ui`

- `eventos*.js`: plantillas de eventos (`PLANTILLAS_EVENTOS`); `expandirPlantillas` las combina con sus variables.
- `ev_xx_N.js`: traducciones de cada plantilla (`EVENTOS_I18N.<lang>[id]`). Si las variables no tienen la misma cantidad de valores que el original, el motor vuelve al español en silencio: `node tools/ev_cobertura.js` lo detecta.
- `i18n*.js`: textos de la interfaz (`I18N[lang]`), con `t(clave, vars)` y respaldo en español.
- `juego.js`: motor (estado, decisiones, temporada, guardado, migraciones). **No toca el DOM.**
- `ui.js`, `ui2.js`, `extras.js`: interfaz. Las pantallas se pintan con `render()`; los clics se despachan por `data-act` → `onAct` → `onActExtra` → `onActMas`.
- `visual.js` + `tema.css`: sistema de diseño, temas, confeti, toasts.
- `sw.template.js` → `sw.js`: service worker con caché versionada por hash del build.

## Ganchos opcionales
Las funciones `desafioDiarioHtml`, `panelExtraHtml`, `dialogoHtml`, `postRender`, `preOpcion`, `alArrancar`, etc. se llaman solo si existen (`typeof f === 'function'`), así los módulos opcionales no rompen el motor.

## Datos del navegador
Ver [PRIVACIDAD.md](PRIVACIDAD.md). Las partidas guardadas pasan por `migrarEstado` al cargarse, para aceptar guardados de versiones anteriores.

## Pruebas
| Comando | Qué verifica |
|---|---|
| `node tools/test.js` | Motor: determinismo, guardado/carga, migración, descenso/ascenso, lesiones, textos en 5 idiomas |
| `node tools/i18n_check.js` | Paridad de claves entre idiomas y claves usadas en el código |
| `node tools/ev_cobertura.js` | Todas las plantillas de eventos traducidas **y aplicadas** en en/pt/fr/it |
| `node tools/simular.js 100` | Simula temporadas y audita el pool de eventos |
| `tools/balance.html?n=300` | Balance por dificultad (servidor estático) |
