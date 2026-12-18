# 3D Vehicle Explorer v3

Configure a Ford Ranger, inspect its assemblies, then drive it across a snowy off-road course. The viewer preloads the local 2019 Ranger GLB and uses a local copy of the drei studio HDR. The mechanical assemblies and snow course use procedural Three.js geometry.

## Run

From `3d-vehicle-explorer`, run `npm ci` and `npm run dev`. Open the local URL printed by Vite. To check the production bundle, run `npm run build`, followed by `npm run preview`.

The app uses React, React Three Fiber, drei, Tailwind CSS and Framer Motion. The source is JavaScript/JSX. There is no TypeScript project or separate type-check script.

## Showroom and inspection

- Five paint finishes update the shared clearcoat material. XL, XLT FX4 and Lariat FX4 use the same GLB exterior. The trim prices and specification presets are illustrative USD configurations for this project.
- The four counters animate on entry and trim selection. XLT FX4 displays 270 hp, 310 lb-ft, 7,500 lbs towing and 8.9 in clearance.
- Showcase uses physical materials. Wireframe draws electric-blue mesh lines. X-Ray uses a translucent shell and orange emissive materials for the engine, suspension, wiring, battery, driveshaft, exhaust and fuel tank.
- Exploded View lifts the shell and separates the wheels and internal assemblies over two seconds. Thin leader lines connect projected anchors to labels. Hidden and inferred parts carry an **ESTIMATED** badge. The inspection views make room for these callouts.
- Drag to orbit and scroll to zoom. **Reset Camera** or **R** returns to the default view. **About Project** opens the project notes, model and photo credits, and estimation caveat.

## Snow course

**Drive It** enters the course with the selected paint. Follow the orange-tipped poles along the winding packed trail, or explore the surrounding hills. **Exit Drive Mode** returns to the showroom.

| Input | Action |
| --- | --- |
| W / Up | Accelerate forward |
| S / Down | Decelerate, then reverse |
| A or D / Left or Right | Steer |
| Space | Brake |
| R / Reset Truck | Return to the trailhead |

This is a simplified kinematic bicycle simulation. The wheels sample the same triangles used to render the snow. Their independent travel follows local contact heights while the chassis responds to average height, pitch and roll. Boulders and the course perimeter stop the truck. The rear camera follows terrain elevation. The HUD reports speed in mph and the current gear.

Canvas DPR is capped at `[1, 1.5]`. Rocks and trail markers use instancing. A single Points draw call recycles 128 snow particles behind the rear tires. The off-road scene mounts only during driving.

## Manual test checklist

- [ ] Load the production preview. Confirm the orange truck renders, the four counters settle at the XLT FX4 values and the browser console stays clear of errors.
- [ ] Select each of the five labeled swatches. Orbit the truck and inspect paint on the cab, hood and bed. Select each trim and verify its selected price and counter animation.
- [ ] Switch between Showcase, Wireframe and X-Ray, including rapid switches. Check the fade, fine blue edges, translucent shell, orange engine/cables/suspension and matching legend. Return to Showcase and confirm the selected paint and normal glass return.
- [ ] Toggle Exploded View both ways, including a reversal mid-transition. Inspect the two-second travel, tracking leader lines and ESTIMATED badges. Drag and zoom, then test Reset Camera and R.
- [ ] Open About Project. Check the photo credit and estimated-part notes. Close it with the close button, backdrop and Escape.
- [ ] Select Drive It. Check the snowy hills, scattered boulders and trail poles. Confirm both showroom panels disappear and the simulation label, speed in mph, keyboard guide and exit control are visible.
- [ ] Drive with WASD and repeat with the arrow keys. Check gradual acceleration, front-wheel steering, reverse gear, individual wheel travel over uneven terrain and smooth rear-camera tracking.
- [ ] Accelerate and watch spray at the rear tires. Brake with Space until the speed reads zero and the spray clears. Drive into a boulder or the perimeter and verify the truck stops and can back away.
- [ ] Press R while moving. Check the trailhead, zero mph and cleared spray. Exit and re-enter Drive Mode. Check paint/trim retention, the studio orbit controls and clean state on re-entry.
- [ ] Resize to a narrow screen. Verify the model, swatches, trim prices, counters and controls remain reachable without horizontal scrolling. Test the course with a connected keyboard.

## Local assets and credits

- [2019 Ford Ranger](https://sketchfab.com/3d-models/2019-ford-ranger-602aa36a40344070985a65b52e066b33) by [asian3dmodel](https://sketchfab.com/nguyenhoanglam20100609), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The source GLB is stored unchanged at `public/models/ford-ranger.glb`. At runtime the viewer fits it to 5.45 m along Z, centers X/Z, grounds all four tires and adjusts the paint and wheel pivots. The wheel UV islands and orange paint mask in `ranger.js` and `Exterior.jsx` are specific to this model's combined texture.
- The local `studio_small_03_1k.hdr` comes from the [drei studio preset](https://github.com/pmndrs/drei-assets/blob/456060a26bbeb8fdf79326f224b6d99b8bcce736/hdri/studio_small_03_1k.hdr).

The primary front-three-quarter reference photograph is credited to Kevauto, Wikimedia Commons, CC BY-SA 4.0. Additional side, rear and blueprint references informed proportions. Hidden parts, cables and suspension details are estimates.
