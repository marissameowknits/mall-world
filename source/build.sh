#!/bin/bash
# Rebuilds the whole mall from code. SAMPLES sets light quality (64 is the finished look, 4 is a quick preview).
set -e
cd "$(dirname "$0")"
mkdir -p out tex site
cp fonts/font.json out/font.json
[ -x bake ] || gcc -O3 -march=native -ffast-math -o bake bake.c -lm -lpthread
python3 tex.py
python3 tex_red.py
python3 art.py
# the mannequins are made separately (see mannequins/README.md), so their finished files are reused here
python3 - <<'P'
import base64,glob,gzip,json,shutil
open('out/people.bin','wb').write(gzip.decompress(base64.b64decode(json.load(open('../data/people-data.json')))));shutil.copy('../data/people.json','out/people.json')
for f in glob.glob('../tex/mn_*.jpg'):shutil.copy(f,'out/')
# so are the posters (see posters/) and the cinema film (see film/)
shutil.copy('../tex/pics.jpg','tex/pics.jpg');shutil.copy('../tex/sil.jpg','tex/sil.jpg');shutil.copytree('../film','site/film',dirs_exist_ok=True)
P
cat w0_core.js w1_con.js w1b_store.js w2_dept.js w3_rest.js w6_wind.js w7_anchor.js w8_more.js w9_detail.js w10_dream.js w11_bright.js w12_rooms.js w13_market.js w14_pools.js w15_real.js w16_esc.js w17_stores.js w18_dolls.js w19_dead.js w20_move.js w21_third.js w22_lift.js w23_detail.js w5_dyn.js w4_out.js > world.js
python3 build.py
python3 -c "from PIL import Image;Image.open('out/covers.png').convert('RGB').save('tex/covers.jpg',quality=86)"
python3 prep.py
./bake l /tmp/b.bin /tmp/light.bin "${SAMPLES:-64}"
python3 pack.py
rm -f site/tex/lily.webp site/tex/worn.jpg site/tex/worn_n.jpg
python3 glue.py
echo "Finished. The game is in source/site/"
