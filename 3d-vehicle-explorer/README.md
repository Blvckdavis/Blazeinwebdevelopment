# 3D Vehicle Explorer — Ford Ranger XLT FX4

An interactive, browser-based **3D Vehicle Explorer** built with **Vite + React + Tailwind CSS + Three.js (`@react-three/fiber`, `@react-three/drei`) + Framer Motion** for a student IT project demonstrating procedural 3D graphics, view switching, interactive assembly exploration, simplified driving physics, and manual software testing.

## Quick Run Instructions

```powershell
cd 3d-vehicle-explorer
npm install
npm run dev
```

Other scripts:
- `npm run build` — creates the production bundle in `dist/`
- `npm run preview` — serves the production build locally

---

## Design & Technical Notes

- **100% Procedural Geometry & Materials:** All vehicle body panels, wheel arches (`THREE.Shape` + `ExtrudeGeometry`), internals, and driving obstacles are generated in code with zero external `.glb` models or image textures.
- **Procedural Studio Environment:** Instead of `@react-three/drei`'s `<Environment preset="studio" />` (which downloads an external HDR file from a CDN at runtime), `SceneSetup.jsx` builds an equivalent studio rig using procedural `<Lightformer>` panels inside `<Environment resolution={256} frames={1}>` so the app runs offline with zero external asset requests.
- **Estimated / Hidden Components:** Because the primary reference is a single front-three-quarter photograph (with side-profile, rear-detail, and blueprint references used for proportions), hidden exterior details (rear tailgate/bumper/bedliner, brake rotors/calipers) and internal parts (2.3L EcoBoost engine, radiator/fan, 12V battery, ladder frame & coilovers, driveshaft/differential, exhaust & muffler, fuel tank, cabin seats & steering) are **estimated** and tagged with an `ESTIMATED` badge in Exploded View and X-Ray mode.
- **Reference Photo Credit:** Kevauto, Wikimedia Commons, CC BY-SA 4.0.

---

## Manual Test Checklist

### 1. Camera & Initial Scene
- [ ] App loads with zero console or WebGL errors and the Saber Metallic Orange Ford Ranger XLT FX4 centered cleanly.
- [ ] **Drag** rotates smoothly around the truck with damping; **Scroll** zooms within bounds without clipping into the ground.
- [ ] **Reset Camera** (or pressing `R`) smoothly returns to the default front-right 3/4 view.

### 2. View Switching (`Shaded` / `Wireframe` / `X-Ray`)
- [ ] **Wireframe** renders the procedural mesh topology cleanly across all body, wheel, and internal parts.
- [ ] **X-Ray** makes the outer shell translucent (`opacity: 0.12`, `depthWrite: false`) while keeping internal assemblies opaque and showing `ESTIMATED` callout labels for every internal part.
- [ ] **Shaded** restores the clearcoat metallic paint, tinted glass, and matte trim cleanly with no leftover transparency.

### 3. Exploded View & Labels
- [ ] **Exploded View** smoothly separates the Hood, Front Fascia & Grille, Body Shell & Cab, Pickup Bed & Tailgate, Wheels/Rotors/Calipers, and all internal subsystems.
- [ ] Callout labels and SVG leader lines track each separated part with **zero overlapping labels** and clear `ESTIMATED` badges on hidden/internal assemblies.
- [ ] Toggling **Exploded View** off smoothly reassembles every part back to its origin and hides exploded labels.

### 4. Driving Demo (`Simplified Simulation`)
- [ ] **Drive Mode** exits Exploded View (if active), switches to Shaded, reveals the test pad (2 speed bumps, suspension ramp, cones), and displays the **Driving Controls** keyboard guide + **Simplified Simulation** speedometer.
- [ ] `W` / `↑` accelerates forward (`D`), `S` / `↓` brakes/reverses (`R`), `A`/`D` or `←`/`→` steers the front wheels and turns the truck, and `Space` brakes to `0 km/h` (`P`).
- [ ] Driving over **Speed Bump 1**, **Speed Bump 2**, and the **Suspension Ramp** animates chassis heave/pitch/roll and updates the terrain readout while the follow camera smoothly trails the truck.

### 5. Reset, About Drawer & Responsive Layout
- [ ] Pressing `R` (or clicking **Reset Truck**) while driving returns the truck to the start line at `0 km/h`.
- [ ] Exiting **Drive Mode** restores the studio grid, re-enables `OrbitControls`, and resets the camera smoothly.
- [ ] **About Project** opens the slide-over drawer with project notes, the single-photo limitation callout, and `Kevauto, Wikimedia Commons, CC BY-SA 4.0` credit; `Close`, backdrop click, or `Esc` closes it.
- [ ] At mobile width (`390×844`), the canvas, top HUD, and bottom dock fit cleanly with zero horizontal overflow.
