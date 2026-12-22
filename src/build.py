import os, sys
here = os.path.dirname(os.path.abspath(__file__))
order = ['paises.js', 'nombres.js', 'eventos.js', 'eventos2.js', 'eventos3.js', 'i18n.js', 'i18n_es.js', 'crest.js', 'clubes.js', 'jugadores.js', 'liga.js', 'temporada.js', 'camiseta.js', 'visual.js'] + [f % l for l in ('en', 'pt', 'fr', 'it') for f in ('i18n_%s.js', 'sim_%s.js', 'ev_%s_1.js', 'ev_%s_2.js', 'ev_%s_3.js', 'ev_%s_4.js', 'ev_%s_5.js')] + ['i18n_extra.js', 'juego.js', 'ideas.js', 'ui2.js', 'extras.js', 'ideas_ui.js', 'ui.js']
parts = []
OPCIONALES = {f % l for l in ('en', 'pt', 'fr', 'it') for f in ('i18n_%s.js', 'sim_%s.js', 'ev_%s_1.js', 'ev_%s_2.js', 'ev_%s_3.js', 'ev_%s_4.js', 'ev_%s_5.js')}
faltan = [f for f in order if f not in OPCIONALES and not os.path.exists(os.path.join(here, f))]
order = [f for f in order if os.path.exists(os.path.join(here, f))]
if faltan:
    sys.exit('ERROR: faltan archivos: ' + ', '.join(faltan))
for f in order:
    parts.append('/* ===== ' + f + ' ===== */\n' + open(os.path.join(here, f), encoding='utf-8').read())
shell = open(os.path.join(here, 'shell.html'), encoding='utf-8').read()
if '/*SCRIPTS*/' not in shell:
    sys.exit('ERROR: shell.html no tiene el marcador /*SCRIPTS*/')
js = '\n'.join(parts).replace('</script>', '<\\/script>')
tema = open(os.path.join(here, 'tema.css'), encoding='utf-8').read()
out = shell.replace('/*TEMA*/', tema).replace('/*SCRIPTS*/', js)
dest = os.path.join(here, '..', 'volvete-dirigente.html')
open(dest, 'w', encoding='utf-8', newline='\n').write(out)
print('ok', len(out), 'bytes')

import re
open(os.path.join(here, '..', 'tools', 'prueba.html'), 'w', encoding='utf-8').write(re.sub(r'<link[^>]*fonts[^>]*>', '', out))
