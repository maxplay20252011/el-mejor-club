# Cómo contribuir

1. Editá solo `src/` (no el HTML generado) y corré `python3 src/build.py`.
2. Commiteá también `volvete-dirigente.html` y `sw.js`: la CI falla si no coinciden con `src/`.
3. Antes de abrir el pull request:
   ```
   node tools/test.js
   node tools/i18n_check.js
   node tools/ev_cobertura.js
   node tools/simular.js 100
   ```
4. **Textos nuevos:** agregá la clave en `i18n_es.js`/`i18n_extra.js` en los 5 idiomas. **Eventos nuevos:** agregá la plantilla en `eventos2.js` y su traducción en `ev_xx_4.js` (mismo `id`, mismas cantidades de variables).
5. **Contenido:** todos los nombres de clubes, personas y marcas deben ser inventados. No agregues escudos, nombres ni fotos reales (ver [LEGAL.md](LEGAL.md)).
6. Un cambio de balance se verifica con `tools/balance.html?n=300` (los chequeos deben dar OK).
