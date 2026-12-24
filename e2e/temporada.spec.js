const { test, expect } = require('@playwright/test');

// Juega una temporada completa en cada idioma y verifica que llegue al final sin errores de consola.
for (const lang of ['es', 'en', 'pt', 'fr', 'it']) {
  test('temporada completa en ' + lang, async ({ page }) => {
    const errores = [];
    page.on('pageerror', e => errores.push(e.message));
    await page.addInitScript(l => { localStorage.setItem('vd_lang', l); localStorage.setItem('vd_tuto', '1'); }, lang);
    await page.goto('/volvete-dirigente.html');
    await page.evaluate(() => { ui.screen = 'elegir'; render(); });
    await page.locator('[data-act="elegirClub"]').first().click();
    for (let i = 0; i < 900; i++) {
      const s = await page.evaluate(() => ui.screen);
      if (s === 'final') break;
      await page.evaluate(() => {
        const go = (a, v) => { const e = document.querySelector(v !== undefined ? `[data-act="${a}"][data-v="${v}"]` : `[data-act="${a}"]`); if (e) { e.click(); return true; } return false; };
        const s = ui.screen;
        if (s === 'dt') go('contratarDT', 0);
        else if (s === 'presupuesto') go('arrancar') || go('confirmarFormacion');
        else if (s === 'formacion') go('confirmarFormacion');
        else if (s === 'evento') go('opcion', 0);
        else if (s === 'resultado') go('siguiente') || go('irFinal');
        else if (s === 'invierno') go('invListo');
        else if (s === 'arranque') go('czSaltar') || go('czListo');
        else if (s === 'sorpresa') go('czSorListo') || go('czSor', 0);
        else if (s === 'minijuego') go('miniSeguir');
        else if (s === 'copaVivo') go('cvSeguir') || go('cvAuto');
        else if (s === 'diario') go('irFinal');
        else if (s === 'pelicula') go('peliFin');
        else { const skip = ['idioma', 'abrirAjustes', 'toggleSonido', 'irMercado', 'irPlantel', 'irTabla', 'irFormacion', 'verPartido', 'noop', 'tutoSig', 'tutoFin', 'abrirDialogo', 'invVender', 'invDT']; const b = [...document.querySelectorAll('#app [data-act]')].find(e => !skip.includes(e.dataset.act)); if (b) b.click(); }
      });
    }
    expect(await page.evaluate(() => ui.screen)).toBe('final');
    expect(errores).toEqual([]);
  });
}

test('sin desbordes horizontales a 320 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto('/volvete-dirigente.html');
  const ancho = await page.evaluate(() => document.documentElement.scrollWidth);
  expect(ancho).toBeLessThanOrEqual(321);
});
