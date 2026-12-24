import os, re, sys
here = os.path.dirname(os.path.abspath(__file__))
order = ['paises.js', 'nombres.js', 'eventos.js', 'eventos2.js', 'eventos3.js', 'i18n.js', 'i18n_es.js', 'crest.js', 'clubes.js', 'jugadores.js', 'liga.js', 'temporada.js', 'camiseta.js', 'visual.js'] + [f % l for l in ('en', 'pt', 'fr', 'it') for f in ('i18n_%s.js', 'sim_%s.js', 'ev_%s_1.js', 'ev_%s_2.js', 'ev_%s_3.js', 'ev_%s_4.js', 'ev_%s_5.js')] + ['i18n_extra.js', 'juego.js', 'ideas.js', 'diversion_t.js', 'diversion.js', 'cosas_es.js', 'cosas_en.js', 'cosas_pt.js', 'cosas_fr.js', 'cosas_it.js', 'cosas.js', 'ui2.js', 'extras.js', 'ideas_ui.js', 'diversion_ui.js', 'cosas_ui.js', 'ui.js']
parts = []
OPCIONALES = {f % l for l in ('en', 'pt', 'fr', 'it') for f in ('i18n_%s.js', 'sim_%s.js', 'ev_%s_1.js', 'ev_%s_2.js', 'ev_%s_3.js', 'ev_%s_4.js', 'ev_%s_5.js')}
faltan = [f for f in order if f not in OPCIONALES and not os.path.exists(os.path.join(here, f))]
order = [f for f in order if os.path.exists(os.path.join(here, f))]
if faltan:
    sys.exit('ERROR: faltan archivos: ' + ', '.join(faltan))
# archivos que son solo datos y textos: se les sacan comentarios y espacios fuera de las comillas (no cambia ningun valor)
DATOS = re.compile(r'^(ev_|sim_|i18n_|eventos|paises|nombres|diversion_t|cosas_(es|en|pt|fr|it)\.)')
PIEZA = re.compile(r"""('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*")|//[^\n]*|/\*.*?\*/|[ \t]*([{}\[\],:;=()?|&])[ \t]*""", re.S)
def compactar(txt):
    return re.sub(r'\n\s*', '\n', PIEZA.sub(lambda m: m.group(1) or m.group(2) or '', txt))
for f in order:
    txt = open(os.path.join(here, f), encoding='utf-8').read()
    if DATOS.match(f) and '`' not in txt:
        txt = compactar(txt)
    parts.append('/* ===== ' + f + ' ===== */\n' + txt)
shell = open(os.path.join(here, 'shell.html'), encoding='utf-8').read()
if '/*SCRIPTS*/' not in shell:
    sys.exit('ERROR: shell.html no tiene el marcador /*SCRIPTS*/')
js = '\n'.join(parts).replace('</script>', '<\\/script>')
js = re.sub(r'^[ \t]+', '', js, flags=re.M)  # la sangria no hace falta en el juego armado (ahorra ~40 KB)
tema = open(os.path.join(here, 'tema.css'), encoding='utf-8').read()
out = shell.replace('/*TEMA*/', tema).replace('/*SCRIPTS*/', js)
dest = os.path.join(here, '..', 'volvete-dirigente.html')
open(dest, 'w', encoding='utf-8', newline='\n').write(out)
print('ok', len(out.encode('utf-8')), 'bytes')

open(os.path.join(here, '..', 'tools', 'prueba.html'), 'w', encoding='utf-8').write(re.sub(r'<link[^>]*fonts[^>]*>', '', out))
