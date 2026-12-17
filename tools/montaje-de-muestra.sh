#!/bin/bash
# Video de MUESTRA para la portada, mientras llegan los clips reales de Will: un montaje de las
# tres fotos de muestra con acercamiento lento y fundidos, que empieza y termina igual para
# repetirse sin salto. Deja el master en marca/video/master-de-muestra.mp4; después se corre
# tools/video-portada.sh con ese archivo.
#
# Cuando Will mande sus clips, este script ya no se usa: se edita un master con sus actividades
# y se pasa directo a tools/video-portada.sh.
set -euo pipefail
export PATH=/opt/homebrew/bin:$PATH

RAIZ="$(cd "$(dirname "$0")/.." && pwd)"
M="$RAIZ/marca/fotos-de-muestra"
SALIDA="$RAIZ/marca/video"
mkdir -p "$SALIDA"

# Cada foto: se agranda para que el acercamiento no tiemble, se recorta a 16:9 y se acerca 8 %.
Z="zoompan=z='min(1+0.0006*on,1.10)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=150:s=1920x1080:fps=30"
ffmpeg -y -loglevel error \
  -loop 1 -t 5 -i "$M/atardecer.jpg" \
  -loop 1 -t 5 -i "$M/surf.jpg" \
  -loop 1 -t 5 -i "$M/barbacoa.jpg" \
  -loop 1 -t 5 -i "$M/atardecer.jpg" \
  -filter_complex "
    [0:v]scale=3840:-2,crop=3840:2160:0:ih*0.60-1080,$Z,format=yuv420p[a];
    [1:v]scale=3840:-2,crop=3840:2160,$Z,format=yuv420p[b];
    [2:v]scale=3840:-2,crop=3840:2160,$Z,format=yuv420p[c];
    [3:v]scale=3840:-2,crop=3840:2160:0:ih*0.60-1080,$Z,format=yuv420p[d];
    [a][b]xfade=transition=fade:duration=1:offset=4[ab];
    [ab][c]xfade=transition=fade:duration=1:offset=8[abc];
    [abc][d]xfade=transition=fade:duration=1:offset=12,trim=start=1:end=13,setpts=PTS-STARTPTS[v]" \
  -map "[v]" -an -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p "$SALIDA/master-de-muestra.mp4"

ls -la "$SALIDA"
