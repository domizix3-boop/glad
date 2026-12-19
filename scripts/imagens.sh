#!/bin/sh
# Gera as imagens do site (AVIF + WebP, várias larguras) em public/img a partir de assets/fotos-originais.
# Para trocar uma foto: substitua o original, ajuste a linha da lista e rode  npm run imagens  (precisa de ffmpeg).
# Só uma foto:  sh scripts/imagens.sh closet
set -e
cd "$(dirname "$0")/.."
mkdir -p public/img
so="$1"
# nome | original | filtro ffmpeg (recorte e cor, ou -) | larguras
while IFS='|' read -r nome original filtro larguras; do
  case "$nome" in ''|\#*) continue ;; esac
  [ -n "$so" ] && [ "$so" != "$nome" ] && continue
  f=""; [ "$filtro" != "-" ] && f="$filtro,"
  for w in $larguras; do
    ffmpeg -nostdin -loglevel error -y -i "assets/fotos-originais/$original" -vf "${f}scale='min($w,iw)':-2:flags=lanczos" \
      -c:v libwebp -quality 74 -compression_level 5 "public/img/$nome-$w.webp"
    ffmpeg -nostdin -loglevel error -y -i "assets/fotos-originais/$original" -vf "${f}scale='min($w,iw)':-2:flags=lanczos,format=yuv420p" \
      -c:v libaom-av1 -still-picture 1 -crf 30 -b:v 0 -cpu-used 6 -threads 2 "public/img/$nome-$w.avif"
  done
  echo "ok  $nome"
done <<'LISTA'
# Topo: parede livre em cima para o título, roupas embaixo. Laranja amansado para terracota.
topo|hero-arara.jpg|crop=3600:2250:0:1620,huesaturation=hue=12:saturation=-0.55:intensity=0.10:colors=r:strength=2,colorbalance=rh=0.015:bh=-0.035:rm=0.01:bm=-0.02|1200 1920 2560
topo-movel|hero-arara.jpg|crop=1840:3900:860:1150,huesaturation=hue=12:saturation=-0.55:intensity=0.10:colors=r:strength=2,colorbalance=rh=0.015:bh=-0.035:rm=0.01:bm=-0.02|480 800 1080
# Sobre
cama|cama.jpg|crop=1170:1462:500:0|480 900
cabides|cabides.jpg|crop=1020:1275:1180:0,huesaturation=hue=-60:saturation=-0.25:colors=c+b+g:strength=12,colorbalance=rm=0.04:bm=-0.04|480 900
vaso|vaso.jpg|crop=1150:1437:0:600|480 900
# Ambientes
closet|closet.jpg|crop=1340:1072:660:930,colorbalance=rm=0.02:bm=-0.03:rh=0.015:bh=-0.03|480 900
escritorio|escritorio.jpg|crop=1660:1328:260:0,colorbalance=rm=0.025:bm=-0.035:rh=0.015:bh=-0.03|480 900
banheiro|banheiro.jpg|crop=1600:1280:400:0,huesaturation=hue=-60:saturation=-0.25:colors=c+b+g:strength=12,colorbalance=rm=0.04:bm=-0.04|480 900
mudanca|mudanca.jpg|crop=1600:1600:100:1060|480 900
desapego|desapego.jpg|crop=1240:1240:330:60,huesaturation=hue=-100:saturation=-0.75:intensity=0.05:colors=b+c:strength=10,huesaturation=saturation=-0.35:colors=r+y:strength=2,colorbalance=rm=0.03:bm=-0.04|480 900
# Área de atendimento
rio|rio.jpg|huesaturation=hue=-10:saturation=-0.15:colors=g+c|1200 1920 2560
rio-movel|rio.jpg|crop=1060:2000:1270:0,huesaturation=hue=-10:saturation=-0.15:colors=g+c|480 800
# Reserva, fora do site (para voltar a usar, tire o # da linha)
#armario|armario.jpg|crop=1180:1770:190:500,colorbalance=rm=0.01:bm=-0.02:rh=0.012:bh=-0.025,huesaturation=saturation=-0.2:colors=r+y|480 900
LISTA
