# Mannequins and store clothes

These scripts make the mannequins and everything that hangs, folds, or stands on the racks and shelves. They need Python 3 with `bpy` (Blender as a module), `numpy`, `scipy`, `scikit-image`, `pyvista`, `pyacvd`, `xatlas`, `fast-simplification`, and `Pillow`. The body shape comes from MakeHuman, which is released under CC0. The paths at the top of the scripts need to point at your own copies.

| Step | Script | What it does |
| --- | --- | --- |
| 1 | `body.py` | Shapes the MakeHuman body into a plain female and male display figure |
| 2 | `cut.py` | Cuts each garment around the body, a little larger than it needs to be |
| 3 | `runsims.sh`, `sim.py` | Drops each garment onto its figure with the cloth simulator |
| 4 | `shoes.py`, `asm.py` | Adds shoes, collars, lapels, belts, buttons, seams, and the stand |
| 5 | `bake.py` | Makes the light version of each figure and paints the lost detail into a picture |
| 6 | `packm.py` | Packs all figures into the game's people file |
| 7 | `hang.py cut`, `runsims.sh`, `hang.py finish`, `furn.py` | Makes the hanging clothes, folded stacks, store shoes, and sofas (`garm.js`) |
