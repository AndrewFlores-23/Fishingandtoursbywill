"""Dibuja la textura de arena del fondo del sitio: estatico/img/arena.svg

    python3 tools/arena.py

Es un mosaico que se repite sin costuras: las ondas que el agua deja en la arena de la playa,
vistas desde arriba. Cada onda lleva una línea clara arriba y una sombra abajo, como si la luz
viniera de arriba, y de eso sale el relieve. El color de la arena no va aquí: lo pone sitio.css
(`--playa`), y este archivo solo suma luces y sombras encima.

Siempre sale igual (la semilla es fija). Para otra arena, cambiar los números de abajo.
"""
import math
import os
import random

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SALIDA = os.path.join(RAIZ, "estatico", "img", "arena.svg")

ANCHO, ALTO = 960, 624     # tamaño del mosaico
ONDAS = 13                 # cuántas ondas caben a lo alto (ALTO / ONDAS = separación)
PASO = 12                  # cada cuántos pixeles se calcula un punto de la línea
SOMBRA = "#B58A52"         # arena mojada, para el lado en sombra
LUZ = "#FFF9EA"            # arena seca al sol, para el lado iluminado

azar = random.Random(7)
separacion = ALTO / ONDAS


def altura(i, x):
    """Altura de la onda i en el punto x. Se repite igual cada ANCHO (a lo ancho) y cada ONDAS
    ondas (a lo alto): por eso el mosaico calza consigo mismo."""
    u = 2 * math.pi * x / ANCHO
    v = 2 * math.pi * i / ONDAS
    return (
        i * separacion + separacion / 2
        + 11.0 * math.sin(u + 1.3 * math.sin(v) + 0.6)
        + 6.0 * math.sin(2 * u + 1.9 * math.sin(v + 1.3) + 2.0)
        + 3.0 * math.sin(3 * u + 2.4 * math.sin(2 * v + 0.4))
        + 2.0 * math.sin(5 * u + 3.0 * math.sin(v + 2.1))
        + 4.0 * math.sin(v * 2 + u)
    )


def trazo(puntos):
    return "M" + "L".join(f"{x:.0f} {y:.1f}" for x, y in puntos)


lineas = []
for i in range(ONDAS):
    # Cada onda se corta una o dos veces: en la playa ninguna sigue entera de lado a lado.
    cortes = sorted(azar.sample(range(80, ANCHO - 80, 20), azar.choice([0, 1, 1, 2])))
    inicio = 0
    for corte in cortes + [ANCHO]:
        fin = corte - (azar.randint(40, 110) if corte != ANCHO else 0)
        if fin - inicio > 40:
            xs = list(range(inicio, fin, PASO)) + [fin]
            lineas.append(trazo([(x, altura(i, x)) for x in xs]))
        inicio = corte + 6

# Horquillas: de vez en cuando una onda se abre y se une con la de abajo.
for _ in range(9):
    i = azar.randrange(ONDAS)
    x0 = azar.randint(40, ANCHO - 200)
    largo = azar.randint(110, 170)
    puntos = []
    for k in range(0, largo + 1, PASO):
        t = k / largo
        suave = t * t * (3 - 2 * t)
        x = x0 + k
        puntos.append((x, altura(i, x) * (1 - suave) + (altura(i + 1, x)) * suave))
    lineas.append(trazo(puntos))

# Granos sueltos, claros y oscuros.
granos = []
for _ in range(260):
    x, y = azar.uniform(3, ANCHO - 3), azar.uniform(3, ALTO - 3)
    r = azar.uniform(0.5, 1.1)
    color, fuerza = (SOMBRA, azar.uniform(0.14, 0.32)) if azar.random() < 0.6 else (LUZ, azar.uniform(0.4, 0.8))
    granos.append(f'<circle cx="{x:.1f}" cy="{y:.1f}" r="{r:.1f}" fill="{color}" opacity="{fuerza:.2f}"/>')

# Las ondas se dibujan tres veces (arriba, en su lugar y abajo) para que las que tocan un borde
# continúen en el mosaico vecino.
copias = "".join(f'<use href="#o" y="{dy}"/>' for dy in (-ALTO, 0, ALTO))
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {ANCHO} {ALTO}" width="{ANCHO}" height="{ALTO}">
<defs><g id="o" fill="none" stroke-linecap="round" stroke-linejoin="round">{"".join(f'<path d="{d}"/>' for d in lineas)}</g></defs>
<g stroke="{SOMBRA}" stroke-width="16" opacity=".07" transform="translate(0 9)">{copias}</g>
<g stroke="{SOMBRA}" stroke-width="7" opacity=".09" transform="translate(0 4)">{copias}</g>
<g stroke="{LUZ}" stroke-width="12" opacity=".2" transform="translate(0 -7)">{copias}</g>
<g stroke="{LUZ}" stroke-width="5" opacity=".28" transform="translate(0 -3)">{copias}</g>
<g stroke="{SOMBRA}" stroke-width="1.2" opacity=".2" transform="translate(0 .9)">{copias}</g>
<g stroke="{LUZ}" stroke-width="1.3" opacity=".5" transform="translate(0 -.7)">{copias}</g>
{"".join(granos)}
</svg>
'''
with open(SALIDA, "w") as f:
    f.write(svg)
print(f"  {os.path.relpath(SALIDA, RAIZ)}  {ANCHO}x{ALTO}  {len(svg) / 1024:.1f} KB")
