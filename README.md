# Mall World

A first-person roller skating game set inside the giant mall that shows up in dreams. You skate the yellow gym-style wooden floors, ride swans down the canal, get lost in an endless food court, and climb through Vesper's, an abandoned department store with flickering lights. Nine keepsakes are hidden around the building. The exit opens once you have all of them.

The main hall takes its feel from two real malls: Marketplace Mall in Henrietta, New York (white ceilings, skylights edged with bulbs, pink and blue-gray tile, black railings, a blue pool with a footbridge) and the Great Mall near San Jose, California (open steel trusses, a car on a turntable, transportation-themed courts). The middle of the hall is 18 m wide and open to a glass roof more than 17 m up, with a clear view from the front doors to Vesper's 120 m away. Every store name and sign in the game is made up.

## Play

The game is a static website with no server code. Any web host works, including GitHub Pages:

1. Open **Settings**, then **Pages**.
2. Under **Branch**, choose `main` and `/ (root)`, then press **Save**.
3. The link appears on the same page after a minute or two.

For a local copy, run this in the folder and open http://localhost:8000:

```
python3 -m http.server
```

The page has to be served this way. A double click on `index.html` will not load the data files.

## Controls

| Action | Computer | Phone |
| --- | --- | --- |
| Skate | W A S D | Left thumb |
| Look | Mouse | Right thumb |
| Faster | Shift | Fast button |
| Jump | Space | Jump button |
| Skates on or off | R | Skates button |
| Ride a swan | E | Button that appears beside a swan |
| Map | M | Map button |

## Accessibility

The game has no sound, and every warning is visual. Flicker in Vesper's is limited in speed, and it becomes a slow fade when the device has Reduce Motion turned on.

## What is inside

| Path | Contents |
| --- | --- |
| `index.html`, `game.js`, `shaders.js`, `people.js` | The game and its renderer, built on three.js r159 (loaded from jsDelivr) |
| `data/` | The mall model, its baked light, and the people |
| `tex/` | Surface textures, light maps, signs, and product packaging |
| `source/` | The scripts that build everything above |

There are 29 open stores with linoleum or carpet floors, tile ceilings, stocked shelves, checkouts, and stockroom doors, plus one that stays shut. Every product, sign, and texture is drawn by code in `source/`.

## Rebuild

This step is only needed to change the mall itself. It takes Python 3 with numpy, Pillow, OpenCV and Playwright, plus gcc and Node.

```
cd source
npm install
bash build.sh
```

`build.sh` draws the textures, builds the mall, traces the light (about seven minutes on two cores), and writes the finished site to `source/site/`.
