# Arquitectura

El juego es **un solo HTML** generado a partir de módulos en `src/`.

```
src/*.js, tema.css, shell.html  ──python3 src/build.py──▶  volvete-dirigente.html  (+ tools/prueba.html)
```

## Orden de los módulos (`src/build.py`)
`paises → nombres → eventos → eventos2 → eventos3 → i18n → i18n_es → crest → clubes → jugadores → liga → temporada → camiseta → visual → [i18n_xx, sim_xx, ev_xx_1..5 por idioma] → i18n_extra → juego → ideas → diversion_t → diversion → ui2 → extras → ideas_ui → diversion_ui → ui`

- `eventos*.js`: plantillas de eventos (`PLANTILLAS_EVENTOS`); `expandirPlantillas` las combina con sus variables.
- `ev_xx_N.js`: traducciones de cada plantilla (`EVENTOS_I18N.<lang>[id]`). Si las variables no tienen la misma cantidad de valores que el original, el motor vuelve al español en silencio: `node tools/ev_cobertura.js` lo detecta.
- `i18n*.js`: textos de la interfaz (`I18N[lang]`), con `t(clave, vars)` y respaldo en español.
- `juego.js`: motor (estado, decisiones, temporada). **No toca el DOM ni guarda nada.**
- `ideas.js`: motor de retos, banco y préstamos, elecciones de socios, inflación, rachas, clima y estadísticas de partido (sin DOM). `ideas_ui.js`: su interfaz (retos en la portada, diálogos de banco y trofeos, avatares dibujados, lectura en voz alta, gráfico de caja).
- `diversion.js`: motor de minijuegos, celular, rueda del destino, copa en vivo y guion de la película (sin DOM). Todo su azar sale de `divRng(tag)`, aparte de `state.rng`, y su estado vive en `state.div`. Solo se activa si `ui.vivo` es verdadero (lo pone `diversion_ui.js`) y el jugador no lo apagó en ⚙; sin eso, la temporada se juega igual que antes. `diversion_t.js`: sus textos en los 5 idiomas. `diversion_ui.js`: pantallas y diálogos, con un único reloj que se pausa con diálogos abiertos o la pestaña oculta.
- `cosas_xx.js`: textos de las 300 cosas de la v6 por idioma (`COSAS_T.<lang>`; listas con partes separadas por `|`). `cosas.js`: su motor (personalidad, cartas, objetos, sorpresas, misiones, oficina, excusas), sin DOM; el estado vive en `state.div.cz`. `cosas_ui.js`: pantallas `arranque` y `sorpresa`, diálogos y 5 minijuegos registrados en `MINI_EXTRA`. La lista completa está en [IDEAS-300.md](IDEAS-300.md).
- `ui.js`, `ui2.js`, `extras.js`: interfaz. Las pantallas se pintan con `render()`; los clics se despachan por `data-act` → `onAct` → `onActExtra` → `onActMas`.
- `visual.js` + `tema.css`: sistema de diseño, temas, confeti, toasts.

## Tamaño
`build.py` saca la sangría del código y compacta los archivos que son solo datos y textos. `tools/test.js` comprueba que los datos del HTML armado sean idénticos a los de `src/`. CI exige menos de 1.800.000 bytes (hasta la v5 eran 1.600.000; las 300 cosas de la v6 en 5 idiomas suman unos 170 KB).

## Ganchos opcionales
Las funciones `desafioDiarioHtml`, `panelExtraHtml`, `dialogoHtml`, `postRender`, `preOpcion`, `alArrancar`, etc. se llaman solo si existen (`typeof f === 'function'`), así los módulos opcionales no rompen el motor.

## Datos del navegador
Ver [PRIVACIDAD.md](PRIVACIDAD.md). **El juego no guarda partidas ni usa base de datos**: la partida, el historial, los trofeos y las estadísticas viven solo en memoria mientras la pestaña está abierta. Lo único que se recuerda en `localStorage` son preferencias (idioma, sonido, accesibilidad, tema, tutorial visto). No hay instalación (PWA), service worker ni código de partida: cada partida arranca con una semilla aleatoria.

## Pruebas
| Comando | Qué verifica |
|---|---|
| `node tools/test.js` | Motor: determinismo, que nada se guarde, retos, banco, elecciones, estadísticas de partido, descenso/ascenso, lesiones, textos en 5 idiomas |
| `node tools/i18n_check.js` | Paridad de claves entre idiomas y claves usadas en el código |
| `node tools/ev_cobertura.js` | Todas las plantillas de eventos traducidas **y aplicadas** en en/pt/fr/it |
| `node tools/simular.js 100` | Simula temporadas y audita el pool de eventos |
| `node tools/simular.js 100 extras` | Lo mismo jugando también minijuegos, celular, rueda y copa en vivo al azar |
| `tools/balance.html?n=300` | Balance por dificultad (servidor estático) |
