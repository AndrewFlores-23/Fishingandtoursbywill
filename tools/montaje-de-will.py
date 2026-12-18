"""Video de la portada con las fotos REALES de Will (marca/fotos-de-will/, ver fuentes.txt).

    python3 tools/montaje-de-will.py
    tools/video-portada.sh marca/video/master-will.mp4 marca/video/master-will-cel.mp4

Las fotos de sus redes son verticales y miden unos 1080 px de ancho: estiradas a lo ancho de una
pantalla de computadora se verían borrosas y cortadas. Por eso salen dos videos distintos:

- Computadora (1920 x 1080): tres franjas verticales, una foto en cada una, a su tamaño real. Cada
  franja cambia de foto por turnos, con un acercamiento lento.
- Celular (1080 x 1350): una foto a la vez, a pantalla completa (casi no se recorta: ya son 4:5).

Los dos empiezan y terminan igual, para repetirse sin salto. Deja los masters en marca/video/.
Cuando Will mande sus clips de video, este montaje se reemplaza por un master editado con ellos.

Necesita Pillow y ffmpeg.
"""
import os
import subprocess
import sys

sys.path.append(os.path.expanduser("~/Library/Python/3.9/lib/python/site-packages"))
from PIL import Image  # noqa: E402

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FOTOS = os.path.join(RAIZ, "marca", "fotos-de-will")
SALIDA = os.path.join(RAIZ, "marca", "video")
FFMPEG = "/opt/homebrew/bin/ffmpeg" if os.path.exists("/opt/homebrew/bin/ffmpeg") else "ffmpeg"
FPS = 30
ACERCA = 0.07            # cuánto se acerca cada foto mientras está en pantalla
MARINO = (7, 43, 76)     # --marino, el color de la línea entre franjas

# (archivo, centro horizontal, centro vertical) del recorte, de 0 a 1. Solo importa cuando la foto
# es más ancha que su franja: dice qué parte se queda.
# Computadora: tres franjas, y en cada una dos fotos que se turnan. La franja de la izquierda
# queda debajo del título; la de la derecha es la que más se ve.
FRANJAS = [
    [("fb-atun-pareja.jpg", 0.50, 0.5), ("ig-jurel-joven.jpg", 0.56, 0.5)],
    [("ig-atun-sombrero.jpg", 0.575, 0.5), ("fb-pez-vela-agua.jpg", 0.42, 0.5)],
    [("fb-pez-gallo.jpg", 0.58, 0.5), ("ig-pez-vela.jpg", 0.62, 0.5)],
]
CAMBIOS = [2.0, 4.5, 7.0]   # segundo en que cada franja pasa a su segunda foto
CICLO = 16.0                # duración del video de computadora
FUNDIDO = 1.0

# Celular: una foto a la vez.
CELULAR = [
    ("ig-pez-vela.jpg", 0.5, 0.5),
    ("fb-atun-pareja.jpg", 0.5, 0.5),
    ("fb-pez-gallo.jpg", 0.5, 0.5),
    ("ig-atun-sombrero.jpg", 0.5, 0.5),
    ("fb-pez-vela-agua.jpg", 0.5, 0.5),
]
TURNO = 3.6                 # segundos por foto en el celular


def abrir(nombre):
    im = Image.open(os.path.join(FOTOS, nombre)).convert("RGB")
    if im.size[1] > 1800:   # las muy grandes se achican una vez, para no hacerlo en cada cuadro
        im = im.resize((round(im.size[0] * 1800 / im.size[1]), 1800), Image.LANCZOS)
    return im


def suave(x):
    x = max(0.0, min(1.0, x))
    return x * x * (3 - 2 * x)


def cuadro(im, cx, cy, ancho, alto, zoom):
    """Recorte de la foto con la forma de su franja, acercado `zoom` veces. El recorte lleva
    decimales, así el acercamiento avanza parejo y no a saltos de un pixel."""
    w, h = im.size
    escala = min(w / ancho, h / alto) / zoom
    rw, rh = ancho * escala, alto * escala
    x0 = max(0.0, min(cx * w - rw / 2, w - rw))
    y0 = max(0.0, min(cy * h - rh / 2, h - rh))
    return im.resize((ancho, alto), Image.BICUBIC, box=(x0, y0, min(x0 + rw, w), min(y0 + rh, h)))


def codificador(ruta, ancho, alto):
    return subprocess.Popen(
        [FFMPEG, "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{ancho}x{alto}", "-r", str(FPS),
         "-i", "-", "-an", "-c:v", "libx264", "-preset", "slow", "-crf", "15", "-pix_fmt", "yuv420p", ruta],
        stdin=subprocess.PIPE,
    )


def computadora():
    ancho, alto, linea = 1920, 1080, 3
    anchos = [639, 636, 639]                      # 639 + 3 + 636 + 3 + 639 = 1920
    fotos = [[(abrir(n), cx, cy) for n, cx, cy in franja] for franja in FRANJAS]
    vida = CICLO / 2 + FUNDIDO                    # lo que dura cada foto en pantalla
    ruta = os.path.join(SALIDA, "master-will.mp4")
    salida = codificador(ruta, ancho, alto)
    for n in range(round(CICLO * FPS)):
        t = n / FPS
        lienzo = Image.new("RGB", (ancho, alto), MARINO)
        x = 0
        for p, (a, b) in enumerate(fotos):
            c = CAMBIOS[p]
            # Cuánto se ve la segunda foto: entra en `c`, se queda medio ciclo y sale.
            ver_b = suave((t - c) / FUNDIDO) * (1 - suave((t - c - CICLO / 2) / FUNDIDO))
            # Avance del acercamiento: 0 cuando la foto empieza a entrar, 1 cuando termina de salir.
            av_b = ((t - c) % CICLO) / vida
            av_a = ((t - c - CICLO / 2) % CICLO) / vida
            pieza = None
            if ver_b < 1:
                pieza = cuadro(a[0], a[1], a[2], anchos[p], alto, 1 + ACERCA * min(av_a, 1))
            if ver_b > 0:
                otra = cuadro(b[0], b[1], b[2], anchos[p], alto, 1 + ACERCA * (1 - min(av_b, 1)))
                pieza = otra if pieza is None else Image.blend(pieza, otra, ver_b)
            lienzo.paste(pieza, (x, 0))
            x += anchos[p] + linea
        salida.stdin.write(lienzo.tobytes())
    salida.stdin.close()
    salida.wait()
    print("  " + os.path.relpath(ruta, RAIZ))


def celular():
    ancho, alto = 1080, 1350
    fotos = [(abrir(n), cx, cy) for n, cx, cy in CELULAR]
    ciclo = TURNO * len(fotos)
    vida = TURNO + FUNDIDO
    ruta = os.path.join(SALIDA, "master-will-cel.mp4")
    salida = codificador(ruta, ancho, alto)
    for n in range(round(ciclo * FPS)):
        t = n / FPS
        lienzo = None
        for k, (im, cx, cy) in enumerate(fotos):
            # La foto k entra durante el segundo anterior a su turno y sale cuando entra la siguiente.
            desde = ((t - (k * TURNO - FUNDIDO)) % ciclo)
            if desde >= vida:
                continue
            ver = suave(desde / FUNDIDO)
            pieza = cuadro(im, cx, cy, ancho, alto, 1 + ACERCA * (desde / vida if k % 2 == 0 else 1 - desde / vida))
            # Debajo va la foto que está saliendo; encima, la que entra.
            if lienzo is None:
                lienzo = (pieza, ver)
            else:
                abajo, arriba = (lienzo, (pieza, ver)) if lienzo[1] >= ver else ((pieza, ver), lienzo)
                lienzo = (Image.blend(abajo[0], arriba[0], arriba[1]), 1.0)
        salida.stdin.write(lienzo[0].tobytes())
    salida.stdin.close()
    salida.wait()
    print("  " + os.path.relpath(ruta, RAIZ))


if __name__ == "__main__":
    os.makedirs(SALIDA, exist_ok=True)
    print("Montaje con las fotos de Will")
    computadora()
    celular()
