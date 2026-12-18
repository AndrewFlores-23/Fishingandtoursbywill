#!/bin/bash
# Prepara el video de fondo de la portada a partir de un video ya editado (el «master»).
#
#   tools/video-portada.sh ruta/al/master.mp4 [ruta/al/master-del-celular.mp4]
#
# El segundo video es opcional: un master vertical (4:5, por ejemplo 1080 x 1350) para el celular.
# Sin él, el video del celular es un recorte del centro del master horizontal.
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
MASTER_CEL="${2:-}"
RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
V="$RAIZ/estatico/video"
F="$RAIZ/estatico/img/fotos"
mkdir -p "$V" "$F"

GRANDE="scale=1280:720:force_original_aspect_ratio=increase,crop=1280:720,fps=30"
CEL="scale=-2:720,crop=576:720,fps=30"
ORIGEN_CEL="$MASTER"
if [ -n "$MASTER_CEL" ]; then
  CEL="scale=576:720:force_original_aspect_ratio=increase,crop=576:720,fps=30"
  ORIGEN_CEL="$MASTER_CEL"
fi

ffmpeg -y -loglevel error -i "$MASTER" -an -vf "$GRANDE" -c:v libx264 -preset slow -crf 31 -pix_fmt yuv420p -movflags +faststart "$V/portada-720.mp4"
ffmpeg -y -loglevel error -i "$MASTER" -an -vf "$GRANDE" -c:v libvpx-vp9 -crf 42 -b:v 0 -row-mt 1 -pix_fmt yuv420p "$V/portada-720.webm"
ffmpeg -y -loglevel error -i "$ORIGEN_CEL" -an -vf "$CEL" -c:v libx264 -preset slow -crf 33 -pix_fmt yuv420p -movflags +faststart "$V/portada-cel.mp4"
ffmpeg -y -loglevel error -i "$ORIGEN_CEL" -an -vf "$CEL" -c:v libvpx-vp9 -crf 44 -b:v 0 -row-mt 1 -pix_fmt yuv420p "$V/portada-cel.webm"

# Primer cuadro: ffmpeg lo saca en PNG y tools/imagenes.py lo pasa a WebP en los tres recortes.
mkdir -p "$RAIZ/marca/video"
ffmpeg -y -loglevel error -i "$MASTER" -frames:v 1 -vf "scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080" "$RAIZ/marca/video/portada-cuadro.png"
# Con master propio para el celular, su primer cuadro sale de ahí; si no, se borra el que hubiera.
rm -f "$RAIZ/marca/video/portada-cuadro-cel.png"
if [ -n "$MASTER_CEL" ]; then
  ffmpeg -y -loglevel error -i "$MASTER_CEL" -frames:v 1 "$RAIZ/marca/video/portada-cuadro-cel.png"
fi
python3 "$RAIZ/tools/imagenes.py" portada

ls -la "$V" "$F"/portada-*
