"""Prepara las imágenes de la web a partir de los originales de marca/.

    python3 tools/imagenes.py

- Logos (marca/logo/originales/*.png, con fondo transparente) -> estatico/img/logo/ en WebP,
  en los anchos que pide cada lugar de la página (1x, 2x y 3x).
- Emblema: la cabeza de Poseidón recortada del logo, para el ícono de la pestaña y del celular.
- Fotos (marca/fotos-de-muestra/ o marca/fotos/) -> estatico/img/fotos/ en WebP, varios anchos.
- Imagen para compartir (WhatsApp, Facebook): estatico/img/compartir.jpg, 1200 x 630.

Necesita Pillow (pip3 install --user pillow).
"""
import json
import os
import sys

sys.path.append(os.path.expanduser("~/Library/Python/3.9/lib/python/site-packages"))
from PIL import Image  # noqa: E402

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIG = os.path.join(RAIZ, "marca", "logo", "originales")
LOGOS = os.path.join(RAIZ, "estatico", "img", "logo")
FOTOS = os.path.join(RAIZ, "estatico", "img", "fotos")
ESTATICO = os.path.join(RAIZ, "estatico")

PAPEL = (251, 246, 236)   # --papel
MARINO = (7, 43, 76)      # --marino


def guardar_webp(im, ruta, calidad=82):
    im.save(ruta, "WEBP", quality=calidad, method=6)
    print(f"  {os.path.relpath(ruta, RAIZ)}  {im.size[0]}x{im.size[1]}  {os.path.getsize(ruta) // 1024} KB")


def a_ancho(im, ancho):
    alto = round(im.size[1] * ancho / im.size[0])
    return im.resize((ancho, alto), Image.LANCZOS)


def logos():
    print("Logos")
    planes = {
        # nombre: (archivo original, anchos)
        "will-iam-horizontal": ("will-iam-horizontal.png", [152, 304, 456]),
        "will-iam-vertical": ("will-iam-vertical.png", [280, 560, 840]),
        "poseidon": ("poseidon.png", [320, 640, 960]),
    }
    for nombre, (archivo, anchos) in planes.items():
        im = Image.open(os.path.join(ORIG, archivo)).convert("RGBA")
        for ancho in anchos:
            guardar_webp(a_ancho(im, ancho), os.path.join(LOGOS, f"{nombre}-{ancho}.webp"), 86 if ancho < 400 else 76)
    # El pez gallo del botón flotante. Su recorte (pez-gallo-recorte.png) se sacó a mano del logo
    # vertical, siguiendo el contorno del pez y quitando el halo celeste; aquí solo se achica.
    pez = Image.open(os.path.join(ORIG, "pez-gallo-recorte.png")).convert("RGBA")
    for ancho in (96, 192):
        guardar_webp(a_ancho(pez, ancho), os.path.join(LOGOS, f"pez-{ancho}.webp"), 90)


def emblema():
    """Cabeza de Poseidón sobre un círculo crema: ícono de la pestaña y del celular."""
    print("Emblema")
    im = Image.open(os.path.join(ORIG, "poseidon.png")).convert("RGBA")
    cabeza = im.crop((1150, 150, 2150, 1150))
    for lado, nombre in [(48, "favicon-48.png"), (192, "icono-192.png"), (512, "icono-512.png"), (180, "apple-touch-icon.png")]:
        lienzo = Image.new("RGBA", (1000, 1000), PAPEL + (255,))
        lienzo.alpha_composite(cabeza)
        final = lienzo.convert("RGB").resize((lado, lado), Image.LANCZOS)
        ruta = os.path.join(ESTATICO, nombre)
        final.save(ruta, "PNG", optimize=True)
        print(f"  {nombre}  {os.path.getsize(ruta) // 1024} KB")
    lienzo = Image.new("RGBA", (1000, 1000), PAPEL + (255,))
    lienzo.alpha_composite(cabeza)
    lienzo.convert("RGB").resize((32, 32), Image.LANCZOS).save(os.path.join(ESTATICO, "favicon.ico"), sizes=[(32, 32)])


def fotos():
    """Cada foto en 480, 800 y 1200 de ancho (nunca más ancha que el original). Deja además
    estatico/img/fotos/medidas.json, que el armado usa para escribir srcset, width y height."""
    print("Fotos")
    medidas = {}
    for carpeta in ("fotos-de-muestra", "fotos"):
        origen = os.path.join(RAIZ, "marca", carpeta)
        if not os.path.isdir(origen):
            continue
        for archivo in sorted(os.listdir(origen)):
            if not archivo.lower().endswith((".jpg", ".jpeg", ".png")):
                continue
            nombre = os.path.splitext(archivo)[0]
            im = Image.open(os.path.join(origen, archivo)).convert("RGB")
            anchos = sorted({min(a, im.size[0]) for a in (480, 800, 1200)})
            for ancho in anchos:
                guardar_webp(a_ancho(im, ancho), os.path.join(FOTOS, f"{nombre}-{ancho}.webp"), 74)
            medidas[nombre] = {"anchos": anchos, "ancho": im.size[0], "alto": im.size[1]}
    with open(os.path.join(FOTOS, "medidas.json"), "w") as f:
        json.dump(medidas, f, indent=2)


def portada():
    """Primer cuadro del video de portada (lo deja tools/video-portada.sh): es lo que se ve
    mientras el video carga. Computadora en 16:9 y celular en 4:5, recorte del centro."""
    print("Portada")
    im = Image.open(os.path.join(RAIZ, "marca", "video", "portada-cuadro.png")).convert("RGB")
    guardar_webp(im.resize((1280, 720), Image.LANCZOS), os.path.join(FOTOS, "portada-1280.webp"), 60)
    guardar_webp(im.resize((640, 360), Image.LANCZOS), os.path.join(FOTOS, "portada-640.webp"), 60)
    propio = os.path.join(RAIZ, "marca", "video", "portada-cuadro-cel.png")
    if os.path.exists(propio):   # el celular tiene su propio video vertical
        cel = Image.open(propio).convert("RGB").resize((576, 720), Image.LANCZOS)
    else:
        ancho = round(im.size[1] * 4 / 5)
        izq = (im.size[0] - ancho) // 2
        cel = im.crop((izq, 0, izq + ancho, im.size[1])).resize((576, 720), Image.LANCZOS)
    guardar_webp(cel, os.path.join(FOTOS, "portada-cel-576.webp"), 60)


def compartir():
    """1200 x 630: fondo crema con el logo horizontal al centro."""
    print("Imagen para compartir")
    lienzo = Image.new("RGBA", (1200, 630), PAPEL + (255,))
    logo = Image.open(os.path.join(ORIG, "will-iam-horizontal.png")).convert("RGBA")
    logo = a_ancho(logo, 1000)
    lienzo.alpha_composite(logo, ((1200 - logo.size[0]) // 2, (630 - logo.size[1]) // 2))
    ruta = os.path.join(ESTATICO, "img", "compartir.jpg")
    lienzo.convert("RGB").save(ruta, "JPEG", quality=86, optimize=True, progressive=True)
    print(f"  img/compartir.jpg  {os.path.getsize(ruta) // 1024} KB")


if __name__ == "__main__":
    os.makedirs(LOGOS, exist_ok=True)
    os.makedirs(FOTOS, exist_ok=True)
    if sys.argv[1:] == ["portada"]:
        portada()
    else:
        logos()
        emblema()
        fotos()
        compartir()
        if os.path.exists(os.path.join(RAIZ, "marca", "video", "portada-cuadro.png")):
            portada()
