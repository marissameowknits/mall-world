# Mall World

A first-person roller skating game set inside the giant mall that shows up in dreams. You skate the yellow wooden floors, ride swans down the canal, get lost in an endless food court, and climb through three department stores: Vesper's, which is abandoned and has flickering lights, and two that are still open, Hollis & Grant and Weldon's.

The mall is one big circle. The main hall connects at both ends to a winding hall of stores, 446 m (about 1,460 feet) long, with stretches where the lights are failing or already off. Keep skating in either direction and you come back around to where you started. There are no exits and no outside. The river runs under a painted night ceiling, the beach has a painted sunset, and every window looks out on more mall.

Nobody else is in the mall. Every so often a faint shadow darts along the very edge of the view for less than a second. A turn of about 3 degrees is enough to make it disappear. In all three department stores, the mannequins change pose and place every time you look away, and they never move while you can see them. Each time you turn back, one of them is facing you, caught in the middle of a step in your direction. It is a different one each time, it stops a few meters away, and it goes back to its own department afterward. Nobody follows you around. Nothing touches you, there is no timer, there is nothing to collect, and no text appears while you skate. The only buttons on screen are the map, pause, and the skating controls.

The main hall takes its feel from two real malls: Marketplace Mall in Henrietta, New York (white ceilings edged with bulbs, pink and blue-gray tile, black railings, a blue pool with a footbridge) and the Great Mall near San Jose, California (open steel trusses, a car on a turntable). The middle of the hall is 18 m wide and open to a roof 17 m up, with a clear view of Vesper's 120 m away. Every store name and sign in the game is made up.

## The department stores

Each one has two floors joined by escalators. The escalators in the two open stores run, one up and one down.

| Store | Where | What is inside |
| --- | --- | --- |
| Vesper's | One end of the main hall | Closing sale signs, empty racks, failing lights |
| Hollis & Grant | On the winding hall, just past the other end of the main hall | Cosmetics, fragrance, fine jewelry, handbags, shoes, men's suits, and sleepwear downstairs. Women's clothing, fitting rooms, bed and bath, china, lamps, frames, and customer service upstairs |
| Weldon's | About halfway around the winding hall | Appliances, televisions, tools, toys, bicycles, clothing, and shoes downstairs. Mattresses, furniture, curtains, rugs, housewares, luggage, a portrait studio, and a credit counter upstairs |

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

The game has no sound, so nothing is missed without it. Flicker is limited in speed, and it becomes a slow fade when the device has Reduce Motion turned on.

## What is inside

| Path | Contents |
| --- | --- |
| `index.html`, `game.js`, `shaders.js`, `people.js` | The game and its renderer, built on three.js r159 (loaded from jsDelivr) |
| `data/` | The mall model, its baked light, your skater, the store mannequins, and the shadow figure |
| `tex/` | Surface textures, light maps, signs, and product packaging |
| `source/` | The scripts that build everything above |

The open stores in the main hall have linoleum or carpet floors, tile ceilings, stocked shelves, checkouts, and stockroom doors. The winding hall adds 41 more storefronts and the two open department stores, some open, most gated or shuttered for the night. Every product, sign, and texture is drawn by code in `source/`.

## Adjust

Two settings are easy to change by hand in `game.js`:

- `DIM` sets how bright the mall is. 1 is fully lit, and the current value is 0.64.
- `SHADE` sets the shadow. In seconds, `stay` is how long it is there, `gap` is the wait before the next one, and `first` is the wait before the first one. `dark` is how solid it looks, from 0 to 1.

## Rebuild

This step is only needed to change the mall itself. It takes Python 3 with numpy, Pillow, OpenCV and Playwright, plus gcc and Node.

```
cd source
npm install
bash build.sh
```

`build.sh` draws the textures, builds the mall, traces the light (about ten minutes on two cores), and writes the finished site to `source/site/`.
