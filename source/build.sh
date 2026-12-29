#!/bin/bash
# Rebuilds the whole mall from code. SAMPLES sets light quality (48 is the finished look, 4 is a quick preview).
set -e
cd "$(dirname "$0")"
mkdir -p out tex site
cp fonts/font.json out/font.json
[ -x bake ] || gcc -O3 -march=native -ffast-math -o bake bake.c -lm -lpthread
python3 tex.py
python3 art.py
python3 people.py
cat w0_core.js w1_con.js w1b_store.js w2_dept.js w3_rest.js w6_wind.js w7_anchor.js w8_more.js w9_detail.js w10_dream.js w5_dyn.js w4_out.js > world.js
python3 build.py
python3 prep.py
./bake l /tmp/b.bin /tmp/light.bin "${SAMPLES:-48}"
# the car on the turntable, from the open Khronos sample models
[ -f out/car.glb ] || curl -fL -o out/car.glb https://raw.githubusercontent.com/KhronosGroup/glTF-Sample-Assets/main/Models/CarConcept/glTF-Binary/CarConcept.glb
node car.mjs out/car.glb out/car.json
python3 pack.py
rm -f site/tex/lily.webp site/tex/worn.jpg site/tex/worn_n.jpg
python3 glue.py
echo "Finished. The game is in source/site/"
