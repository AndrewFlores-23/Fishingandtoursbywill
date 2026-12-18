"""Dibuja la arena que entierra la tarjeta de «Sobre Will»: estatico/img/sobre-marco.svg

    python3 tools/marco-arena.py

La tarjeta se ve enterrada: la arena le tapa los cuatro bordes con una orilla irregular, le
echa sombra encima y le deja boronitas (granos y terroncitos) regadas cerca del borde, más
juntas junto a la orilla y más ralas hacia adentro.

sitio.css usa este archivo como `border-image` de `.sobre::before`: las cuatro esquinas van
fijas y los cuatro lados se repiten las veces que haga falta, así sirve para cualquier tamaño
de tarjeta. El centro no se pinta.

Qué se pinta, de afuera hacia adentro:
  - nada (transparente): ahí se sigue viendo la arena del fondo, con sus ondas;
  - una línea de luz en el filo de la arena, como arena amontonada;
  - el crema de la tarjeta, con el polvo de arena, la sombra de la orilla y las boronitas.
    El crema se corta a FONDO de la orilla (de ahí en adelante lo pone la propia tarjeta);
    la sombra y el polvo se apagan antes, así no queda ninguna línea en la unión.

Medidas (en unidades del dibujo; sitio.css las pasa a pixeles con `--k`):
  FUERA   de la orilla hacia afuera: lo que el dibujo sobresale de la tarjeta
  BORDE   de la orilla hacia adentro: el borde transparente de la tarjeta
  ESQUINA lo que mide cada esquina (el corte del border-image)
  TRAMO   el largo del pedazo de lado que se repite
Si se cambian, hay que cambiar también los números de `.sobre` en sitio.css.
"""
import math
import os
import random

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SALIDA = os.path.join(RAIZ, "estatico", "img", "sobre-marco.svg")

FUERA, BORDE, ESQUINA, TRAMO = 50, 70, 200, 600
LADO = ESQUINA * 2 + TRAMO
RADIO = 60                       # radio de las esquinas de la orilla
FONDO = 96                       # hasta dónde pinta el crema, medido desde la orilla
PAPEL = "#FBF6EC"                # el crema de la tarjeta (--papel)
PLAYA = "#F1DCB6"                # la arena del fondo (--playa)
LUZ = "#FFF9EA"
SOMBRA = "#604016"
GRANOS = ["#E6CA97", "#D9B67F", "#C9A067", "#B58A52"]   # de claro a oscuro
GRUESOS = [1.7, 2.5, 3.4]        # diámetro de los granos
ALCANCE = 118                    # lo más lejos de la orilla que llega un grano

azar = random.Random(11)
A, B = FUERA + RADIO, LADO - FUERA - RADIO     # donde terminan los arcos de las esquinas
RECTO = B - A                                   # largo del tramo recto de cada lado


def suave(x):
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)


def lado_onda():
    """Una orilla distinta para cada lado. Se repite cada TRAMO (así el pedazo del medio empata
    consigo mismo) y se aplana al llegar a los arcos de las esquinas."""
    armonicos = [(azar.uniform(0.55, 1) * amp, azar.uniform(0, math.tau)) for amp in (7.5, 6, 4.2, 2.6, 1.6)]

    def f(s):                                   # s: distancia recorrida desde el arco, 0..RECTO
        u = math.tau * (s + A - ESQUINA) / TRAMO
        v = sum(a * math.sin((n + 1) * u + fase) for n, (a, fase) in enumerate(armonicos))
        return v * suave(s / (ESQUINA - A)) * suave((RECTO - s) / (ESQUINA - A))

    return f


# Cada lado: de dónde sale, hacia dónde corre y hacia dónde queda «adentro» de la tarjeta.
LADOS = [
    ((A, FUERA), (1, 0), (0, 1)),                    # arriba, de izquierda a derecha
    ((LADO - FUERA, A), (0, 1), (-1, 0)),            # derecha, bajando
    ((B, LADO - FUERA), (-1, 0), (0, -1)),           # abajo, de derecha a izquierda
    ((FUERA, B), (0, -1), (1, 0)),                   # izquierda, subiendo
]
ONDAS = [lado_onda() for _ in LADOS]
# Centro de cada arco y ángulo en que empieza (el arco que sigue a cada lado, girando a la derecha)
ARCOS = [((B, A), -90), ((B, B), 0), ((A, B), 90), ((A, A), 180)]


def punto(i, s, d=0.0):
    """Punto del lado i a distancia s del arco y a d de la orilla hacia adentro."""
    (x0, y0), (dx, dy), (nx, ny) = LADOS[i]
    h = ONDAS[i](s) + d
    return x0 + dx * s + nx * h, y0 + dy * s + ny * h


P = lambda x, y: f"{x:.1f} {y:.1f}"
d = ""
for i in range(4):
    pts = [punto(i, s) for s in range(0, RECTO + 1, 10)]
    d += ("M" if i == 0 else "L") + "L".join(P(*p) for p in pts)
    fin = punto((i + 1) % 4, 0)
    d += f"A{RADIO} {RADIO} 0 0 1 " + P(*fin)
d += "Z"


# --- Boronitas -------------------------------------------------------------------------------
def lejos_de_cortes(x, y, margen):
    """Que nada quede partido por los cortes del border-image."""
    return all(abs(v - c) > margen for v in (x, y) for c in (ESQUINA, LADO - ESQUINA))


def sitio(margen, media, tope):
    """Un lugar al azar sobre la tarjeta: cerca de la orilla casi siempre, lejos pocas veces."""
    while True:
        dist = min(azar.expovariate(1 / media), tope) + azar.uniform(1.5, 4)
        if azar.random() < 4 * RECTO / (4 * RECTO + math.tau * RADIO):
            x, y = punto(azar.randrange(4), azar.uniform(0, RECTO), dist)
        else:
            (cx, cy), a0 = azar.choice(ARCOS)
            ang = math.radians(a0 + azar.uniform(0, 90))
            r = max(RADIO - dist, 3)
            x, y = cx + r * math.cos(ang), cy + r * math.sin(ang)
        if lejos_de_cortes(x, y, margen):
            return x, y


grupos = {}
for _ in range(1500):
    x, y = sitio(2.5, 21, ALCANCE)
    clave = (azar.choices(range(4), (3, 4, 3, 2))[0], azar.choices(range(3), (6, 3, 1))[0])
    grupos.setdefault(clave, []).append(f"M{x:.0f} {y:.0f}h.1")
granos = "".join(
    f'<path d="{"".join(v)}" stroke="{GRANOS[c]}" stroke-width="{GRUESOS[g]}"/>'
    for (c, g), v in sorted(grupos.items())
)


def terron(x, y, r):
    """Un terroncito de arena: un bulto irregular de puntas redondeadas."""
    n = azar.randint(6, 8)
    giro = azar.uniform(0, math.tau)
    v = [
        (x + r * azar.uniform(.72, 1.12) * math.cos(giro + math.tau * k / n),
         y + r * azar.uniform(.6, .95) * math.sin(giro + math.tau * k / n))
        for k in range(n)
    ]
    medio = lambda p, q: ((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)
    t = "M" + P(*medio(v[-1], v[0]))
    for k in range(n):
        t += "Q" + P(*v[k]) + " " + P(*medio(v[k], v[(k + 1) % n]))
    return t + "Z"


terrones, brillos = "", ""
for _ in range(120):
    x, y = sitio(9, 15, 62)
    r = azar.uniform(2.6, 5.4)
    terrones += terron(x, y, r)
    brillos += f"M{x - r * .3:.1f} {y - r * .32:.1f}h.1"

svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {LADO} {LADO}" width="{LADO}" height="{LADO}">
<defs>
<path id="o" d="{d}"/>
<path id="t" d="{terrones}"/>
<clipPath id="dentro"><use href="#o"/></clipPath>
<filter id="ancha" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="7"/></filter>
<filter id="media" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="3.5"/></filter>
<filter id="fina" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.6"/></filter>
</defs>
<use href="#o" fill="none" stroke="{LUZ}" stroke-width="22" opacity=".5" filter="url(#media)"/>
<use href="#o" fill="none" stroke="{LUZ}" stroke-width="6" opacity=".95" stroke-linejoin="round"/>
<g clip-path="url(#dentro)">
<use href="#o" fill="none" stroke="{PAPEL}" stroke-width="{FONDO * 2}"/>
<use href="#o" fill="none" stroke="{PLAYA}" stroke-width="44" opacity=".55" filter="url(#ancha)"/>
<use href="#o" fill="none" stroke="{SOMBRA}" stroke-width="20" opacity=".22" filter="url(#media)"/>
<use href="#o" fill="none" stroke="{SOMBRA}" stroke-width="8" opacity=".3" filter="url(#fina)"/>
<g fill="none" stroke-linecap="round">{granos}</g>
<use href="#t" fill="{SOMBRA}" opacity=".3" transform="translate(.9 1.6)" filter="url(#fina)"/>
<use href="#t" fill="#E9CF9E" stroke="#C9A067" stroke-width=".7"/>
<path d="{brillos}" fill="none" stroke="{LUZ}" stroke-width="1.8" stroke-linecap="round" opacity=".85"/>
</g>
</svg>
'''
with open(SALIDA, "w") as f:
    f.write(svg)
print(f"  {os.path.relpath(SALIDA, RAIZ)}  {LADO}x{LADO}  {len(svg) / 1024:.1f} KB")
