"""Genera los iconos PNG de la app (sin dependencias): python tools/iconos.py"""
import os, struct, zlib, math

raiz = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')

def png(path, w, h, filas):
    raw = b''.join(b'\x00' + bytes(f) for f in filas)
    def chunk(tag, data):
        c = struct.pack('>I', len(data)) + tag + data
        return c + struct.pack('>I', zlib.crc32(tag + data) & 0xffffffff)
    datos = b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', w, h, 8, 6, 0, 0, 0)) + chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b'')
    open(path, 'wb').write(datos)

def mezclar(a, b, t):
    return tuple(a[i] + (b[i] - a[i]) * t for i in range(3))

def escudo(u, v):
    """u,v en [0,1]: devuelve distancia normalizada dentro del escudo (<=1 es adentro) o None."""
    if v < 0.20 or v > 0.86: return None
    if v <= 0.52: semi = 0.26
    else:
        k = (v - 0.52) / 0.34
        semi = 0.26 * (1 - k ** 1.7)
    d = abs(u - 0.5)
    return d / semi if semi > 0.0005 and d <= semi else None

def pixel(u, v, redondeado):
    # fondo: degradado azul noche + resplandor
    fondo = mezclar((6, 9, 16), (13, 38, 56), min(1, v * 0.9 + (0.5 - abs(u - 0.5)) * 0.25))
    a = 255
    if redondeado:
        r = 0.18
        cx = min(max(u, r), 1 - r); cy = min(max(v, r), 1 - r)
        if (u - cx) ** 2 + (v - cy) ** 2 > r * r: return (0, 0, 0, 0)
    col = fondo
    e = escudo(u, v)
    if e is not None:
        borde = 1 - e
        # anillo dorado exterior, interior azul oscuro
        oro = mezclar((246, 214, 120), (176, 132, 38), min(1, (v - 0.2) / 0.66))
        interior = escudo(u, v - 0.0)
        # interior: reducir el escudo
        u2 = 0.5 + (u - 0.5) / 0.80; v2 = 0.52 + (v - 0.52) / 0.80
        ei = escudo(u2, v2)
        if ei is None:
            col = oro
        else:
            col = mezclar((16, 44, 78), (8, 22, 44), min(1, (v - 0.2) / 0.66))
            # balon: circulo claro con "pentagono" oscuro
            bx, by, br = 0.5, 0.47, 0.115
            dd = math.hypot(u - bx, v - by)
            if dd <= br:
                col = (245, 245, 238)
                p = math.hypot(u - bx, v - by)
                ang = math.atan2(v - by, u - bx)
                if p < br * 0.42: col = (28, 32, 40)
                else:
                    for k in range(5):
                        aa = -math.pi / 2 + k * 2 * math.pi / 5
                        px, py = bx + math.cos(aa) * br * 0.9, by + math.sin(aa) * br * 0.9
                        if math.hypot(u - px, v - py) < br * 0.22: col = (28, 32, 40)
            elif dd <= br + 0.012:
                col = oro
            # franja dorada inferior
            if 0.66 < v < 0.70 and abs(u - 0.5) < 0.2 * (1 - (v - 0.66) * 3): col = oro
    return (int(col[0]), int(col[1]), int(col[2]), a)

def generar(n, nombre, redondeado=True, margen=0.0):
    SS = 2
    filas = []
    for y in range(n):
        fila = []
        for x in range(n):
            acc = [0, 0, 0, 0]
            for sy in range(SS):
                for sx in range(SS):
                    u = (x + (sx + 0.5) / SS) / n
                    v = (y + (sy + 0.5) / SS) / n
                    if margen:
                        u = 0.5 + (u - 0.5) / (1 - margen); v = 0.5 + (v - 0.5) / (1 - margen)
                    p = pixel(u, v, redondeado)
                    acc[0] += p[0] * p[3]; acc[1] += p[1] * p[3]; acc[2] += p[2] * p[3]; acc[3] += p[3]
            if acc[3] == 0: fila += [0, 0, 0, 0]
            else: fila += [acc[0] // acc[3], acc[1] // acc[3], acc[2] // acc[3], acc[3] // (SS * SS)]
        filas.append(fila)
    png(os.path.join(raiz, nombre), n, n, filas)
    print('ok', nombre)

generar(192, 'icon-192.png')
generar(512, 'icon-512.png')
generar(512, 'icon-maskable-512.png', redondeado=False, margen=0.22)
