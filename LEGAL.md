# Aviso legal y medidas de protección

> Esto es una auditoría técnica del contenido del juego, **no es asesoramiento legal**. Si el juego se va a monetizar (anuncios, ventas, patrocinios) o a distribuir en tiendas de apps, conviene que lo revise una persona abogada de tu país.

## Qué se revisó y qué se hizo

| Riesgo | Hallazgo | Medida aplicada |
|---|---|---|
| **Marcas y nombres de clubes reales** | El roster usaba 45 nombres de clubes reales (marcas registradas) en un juego de sátira con escándalos, quiebras y descensos. Es el riesgo más alto: uso de marca, competencia desleal y daño a la reputación. | Todos los clubes tienen **nombres inventados** (`src/clubes.js`). Ninguno reproduce un club real. |
| **Escudos y camisetas** | Los escudos se generan por código. Hay una lista interna de combinaciones de colores de clubes reales que el creador **bloquea** (`src/crest.js`) para que ningún escudo se parezca a uno existente. | Se mantiene el bloqueo. No hay imágenes de terceros. |
| **Personas reales** | Los nombres de jugadores, dirigentes y periodistas se generan combinando nombres y apellidos comunes. No hay personas reales identificables en los eventos. | Aviso de que cualquier coincidencia es casual (pie de pantalla, términos de uso). |
| **Competiciones y marcas comerciales** | No se nombran ligas, torneos, federaciones ni marcas comerciales. | Sin afiliación declarada. |
| **Datos personales (RGPD / LGPD / Ley 25.326)** | El juego no tiene cuentas, ni cookies de seguimiento, ni analítica. No se guarda ninguna partida ni hay base de datos; solo se recuerdan preferencias (idioma, sonido, accesibilidad) en el navegador. | Política de privacidad dentro del juego (5 idiomas) y botón para **borrar las preferencias**. |
| **Google Fonts** | Cargar fuentes desde Google envía la IP de cada visitante a Google; hay antecedentes de reclamos en Europa por esto. | Se **eliminó**: el juego usa las tipografías del sistema. |
| **Banderas (flagcdn.com)** | Se piden como imagen a un servicio externo (ve la IP del visitante). | Se declara en la política de privacidad; sin conexión se usan emojis. |
| **Apuestas / menores** | Hay eventos con la palabra «apuesta» solo como metáfora. No hay apuestas ni dinero real. | Términos de uso: sin apuestas, recomendado para mayores de 13. |
| **Garantía y responsabilidad** | — | Términos de uso: se ofrece «tal cual», limitación de responsabilidad. |
| **Reclamos de terceros** | — | Los términos indican un canal de contacto (issues del repositorio) para corregir o retirar contenido. |
| **Licencias de terceros** | Se usan las tipografías del sistema; las banderas son de flagcdn.com. | Pantalla «Licencias y créditos». |

## Lo que queda de tu lado

1. **Elegir una licencia para el código** (por ejemplo MIT, o «todos los derechos reservados») y agregar un archivo `LICENSE`. No lo elegí por vos.
2. **Nombre del juego:** buscá «Volvete Dirigente» en el registro de marcas de tu país (en Argentina, el INPI) antes de promocionarlo o monetizarlo.
3. **Contacto:** los términos remiten a los *issues* del repositorio. Si querés un mail propio, cambialo en `terms.p6` (`src/i18n_extra.js`).
4. **Si vas a publicar en tiendas** (Google Play, App Store): vas a necesitar una política de privacidad en una URL pública y la clasificación por edades. El texto de `PRIVACIDAD` está en el juego (⚙ → Privacidad).
5. **Si agregás anuncios, analítica o cuentas:** hay que actualizar la política de privacidad, pedir consentimiento (banner de cookies) y revisar el cumplimiento de RGPD/LGPD.
6. **No agregues** escudos, nombres ni fotos de clubes o futbolistas reales, ni música o sonidos de terceros sin licencia.
