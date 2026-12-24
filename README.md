# Volvete Dirigente

Juego de navegador: una temporada al frente de un club de fútbol, trece decisiones. Abrí `volvete-dirigente.html`.

## Estadísticas
Gestión, Prensa, Resultado, Caja y **Vestuario**. Se contradicen a propósito: recortar gastos mejora la caja pero resiente al vestuario; vender una figura lo golpea fuerte. Un vestuario bajo (<30) resta resultado; alto (≥75) suma. En 0, el plantel se rebela y termina tu mandato.

## Consecuencias
Algunas decisiones vuelven: vender una figura, recortar gastos, enojar a la prensa, una racha ganadora o un vestuario roto disparan eventos encadenados (`requiere` en `src/eventos.js`).

## Liga y tabla
Hay una liga de 12 equipos (11 rivales ficticios por semilla). Tus puntos salen del resultado deportivo acumulado; la tabla se ve durante la temporada (botón **Tabla**) y al final. 1º es campeón, 2º-3º zona de copa y 11º-12º descienden. El puesto final aparece en el veredicto, los logros (Campeón, Descenso) y la tarjeta para compartir.

## Tarjeta para compartir
La tarjeta descargable suma puesto en la tabla, objetivo, puntaje y los dos titulares más fuertes de la temporada, con un desafío al pie ("¿Podés superarme?") y el link del juego.

## Tests de balance
`tools/balance.html?n=300` (abrir con un servidor estático, p. ej. `python -m http.server` en la raíz) simula temporadas con cuatro políticas por dificultad y verifica: finales prematuros, "Leyenda" alcanzable pero no regalada, objetivo y campeón dentro de rango, cobertura del pool y que **ninguna opción domine a otra** (el motor suma ahorro de caja a la opción dominada, ver `equilibrarOpciones` en `src/eventos.js`).

## Dispositivos y países
El diseño se adapta a celular (desde 320 px, vertical y horizontal), tablet y escritorio: en pantallas grandes el creador de escudo y la formación pasan a dos columnas y la lista de clubes a tres. Hay 215 países y territorios: los 193 de la ONU, Santa Sede, Palestina y 20 selecciones y territorios (Inglaterra, Escocia, Gales, Irlanda del Norte, Taiwán, Kosovo, Hong Kong, Puerto Rico y otros). Las banderas se cargan como imagen desde flagcdn.com y, si no hay conexión, caen al emoji.

## Una temporada completa
Además de las 13 decisiones, la temporada tiene **22 fechas de liga** con resultados y goleadores (pantalla *Partidos*), una **copa** de cuatro rondas, un **clásico** contra un rival fijo, **renovaciones de contrato** a mitad de camino y un **mercado de invierno** con ofertas por tus jugadores, juveniles de la cantera y cambio de DT. Al terminar podés seguir con la **temporada siguiente** (modo carrera): los jugadores envejecen y evolucionan, los contratos vencen, los rivales cambian y se heredan la caja y parte de la reputación.

## El club
Pantalla *Club*: **estadio y socios** (cuota popular, normal o premium, ampliación del estadio), **cantera** (3 niveles), **sponsor** (seguro, equilibrado o agresivo, con cláusulas), **director técnico** (ofensivo, defensivo, formador o motivador, con sueldo) y la **camiseta**, que se arma con los colores del escudo. Hay finales especiales (doblete, dinastía, salvación milagrosa, club refundado...).

## Eventos
Más de 1.200 eventos concretos a partir de ~170 plantillas: estacionales (inicio, medio y cierre de temporada), eventos por país o región (`paises`, `geo`, `cluster`), personajes recurrentes (periodista, hincha, empresario), 13 cadenas de consecuencias y eventos de clásico.

## Idiomas y accesibilidad
Español, English, Português, Français e Italiano (se elige en el inicio o en ⚙; se detecta el del navegador). Los textos viven en `src/i18n_es.js` y `src/i18n_xx.js`; las traducciones de eventos en `src/ev_xx_*.js` y los nombres de símbolos en `src/sim_xx.js`. `tools/i18n_check.html?lang=en` verifica que no falte ninguna clave ni cambien los marcadores `{x}`. El panel ⚙ ofrece tamaño de letra, alto contraste, reducir movimiento y sonido; la interfaz usa roles ARIA, anuncios para lectores de pantalla, enlace "saltar al contenido" y navegación por teclado.

## Desarrollo
- Código en `src/`; `python3 src/build.py` genera `volvete-dirigente.html` (falla si falta un archivo).
- `node tools/simular.js 300` simula temporadas completas (con copa, invierno y renovaciones) por dificultad y política, y audita el pool de eventos.
- CI verifica que el HTML versionado coincida con `src/`.

## Novedades v3
Rediseño visual (temas oscuro, claro y colores del club; modo daltónico, tipografía para dislexia), partidos en vivo, táctica y lesiones, segunda división con ascenso y descenso, desafío diario, estadísticas y niveles de dirigente (solo mientras la pestaña está abierta), historia de la temporada (gráfico y línea de tiempo), deshacer en dificultad fácil, tutorial, filtros y comparador de jugadores, tarjeta vertical 9:16 y enlace para compartir escudos.

**Sin guardado ni instalación:** el juego no guarda partidas, no usa base de datos, no se instala (sin PWA) y no tiene código de partida. Solo recuerda preferencias (idioma, sonido, accesibilidad).

## Novedades v4
Retos de reglas (sin vender, sin escándalos, caja en cero, relajado, duro), banco y préstamos con interés, elecciones de socios e inflación al cerrar cada mandato, 6 eventos nuevos (vicepresidente traidor, auditoría, rumor falso, carta documento, representante, donación), clima y estadísticas en cada partido, rachas y gráfico de caja, sala de trofeos de la sesión, avatares dibujados, temas retro/diario/TV, botones grandes, lectura en voz alta y panel `?debug=1`.

## Novedades v5
- **Minijuegos** entre decisiones: penal del presidente, regateo, conferencia de prensa, orden del día y asado del plantel. Cuatro por temporada, siempre se pueden saltar.
- **Celular del presidente**: llegan mensajes y cada respuesta tiene consecuencias.
- **Rueda del destino**: dos giros por temporada, con la opción de desafiar al destino.
- **Copa en vivo**: leés la jugada, levantás a la tribuna y le gritás al técnico; acertar mejora las chances.
- **Película final** de la temporada, que se puede volver a ver.

Los minijuegos y la copa en vivo se apagan desde ⚙.

## Novedades v6
Trescientas cosas nuevas, en los 5 idiomas ([lista completa](IDEAS-300.md)):
- **Arranque de temporada**: elegís una personalidad y una carta boca abajo que cambia las reglas.
- **Mochila** con 30 objetos, **misiones** que los regalan y **30 sorpresas** con dos salidas.
- **Oficina** para revolver, con un tesoro escondido y un loro.
- **Excusas para la prensa** después de perder, cantitos y titulares.
- **5 minijuegos** más: trivia, perro en la cancha, tres puertas, el espía y atajar penales.
- Premios absurdos en la película final, más mensajes en el celular y más jugadas en la copa.

Con los extras prendidos los socios exigen un poco más, para que la ayuda no regale la temporada. Todo se apaga desde ⚙.

## Pruebas
- `node tools/test.js` — pruebas del motor (determinismo, que nada se guarde, retos, banco, lesiones, descenso…).
- `node tools/i18n_check.js` — las 5 lenguas tienen todas las claves y el código no usa claves inexistentes.
- `node tools/ev_cobertura.js` — todas las plantillas de eventos traducidas y aplicadas en en/pt/fr/it.
- `node tools/simular.js 100` — simulación de temporadas.
- `e2e/` — prueba con Playwright (workflow manual `e2e`; todavía no se corrió en CI).
- `python tools/iconos.py` — regenera los íconos de la app.

## Legal
Ver [LEGAL.md](LEGAL.md), [PRIVACIDAD.md](PRIVACIDAD.md), [ARQUITECTURA.md](ARQUITECTURA.md) y [CONTRIBUTING.md](CONTRIBUTING.md): todos los nombres de clubes son inventados, no hay servicios externos de tipografías y el juego incluye términos de uso y política de privacidad.
