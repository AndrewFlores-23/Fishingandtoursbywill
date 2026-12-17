#!/bin/bash
# Prepara el video de fondo de la portada a partir de un video ya editado (el «master»).
#
#   tools/video-portada.sh ruta/al/master.mp4
#
# Saca, sin sonido y listos para la web:
#   estatico/video/portada-720.mp4 / .webm    computadora (1280 x 720)
#   estatico/video/portada-cel.mp4 / .webm    celular (576 x 720, recorte del centro)
#   estatico/img/fotos/portada-{640,1280}.webp y portada-cel-576.webp   primer cuadro, que es
#       lo que se ve mientras el video carga (y lo único que se ve con ahorro de datos).
#
# El master ideal: 12 a 20 s, horizontal, 1920 x 1080, que termine igual que empieza (la web lo
# repite). Lo importante debe quedar al centro: en el celular se recorta a lo alto.
set -euo pipefail
export PATH=/opt/homebrew/bin:$PATH

MASTER="${1:?Falta la ruta del video master}"
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
V="$RAIZ/estatico/video"
F="$RAIZ/estatico/img/fotos"
mkdir -p "$V" "$F"

GRANDE="scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,fps=30"
CEL="scale=-2:720,crop=576:720,fps=30"

ffmpeg -y -loglevel error -i "$MASTER" -an -vf "$GRANDE" -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart "$V/portada-720.mp4"
ffmpeg -y -loglevel error -i "$MASTER" -an -vf "$GRANDE" -c:v libvpx-vp9 -crf 38 -b:v 0 -row-mt 1 -pix_fmt yuv420p "$V/portada-720.webm"
ffmpeg -y -loglevel error -i "$MASTER" -an -vf "$CEL" -c:v libx264 -preset slow -crf 29 -pix_fmt yuv420p -movflags +faststart "$V/portada-cel.mp4"
ffmpeg -y -loglevel error -i "$MASTER" -an -vf "$CEL" -c:v libvpx-vp9 -crf 39 -b:v 0 -row-mt 1 -pix_fmt yuv420p "$V/portada-cel.webm"

# Primer cuadro: ffmpeg lo saca en PNG y tools/imagenes.py lo pasa a WebP en los tres recortes.
mkdir -p "$RAIZ/marca/video"
ffmpeg -y -loglevel error -i "$MASTER" -frames:v 1 -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" "$RAIZ/marca/video/portada-cuadro.png"
python3 "$RAIZ/tools/imagenes.py" portada

ls -la "$V" "$F"/portada-*
