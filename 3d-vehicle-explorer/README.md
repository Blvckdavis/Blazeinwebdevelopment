# 3D Vehicle Explorer — Ford Ranger XLT FX4

A single-file, browser-based 3D Vehicle Explorer built for a student IT project demonstrating JavaScript ES modules, procedural 3D rendering with Three.js, user interaction, and manual software testing.

## Quick Run Instructions

Because all geometry and materials are 100% procedural (no `.glb` models or image textures), there are no local CORS texture issues, and Three.js + `OrbitControls` load via an ES module `importmap` from jsDelivr CDN.

### Option A: Open directly in a modern browser
Double-click `index.html` (or drag it into Chrome, Edge, or Firefox). *(Requires an internet connection on first load to fetch Three.js from jsDelivr.)*

### Option B: Run a local static server (recommended for classroom demos)
From the `3d-vehicle-explorer` folder:

```powershell
# Using Python 3
python -m http.server 8080

# Or using Node.js (npx)
npx serve .
```

Then open `http://localhost:8080` in your browser.

---

## Reference Photo & Modeling Note

- **Reference Photo Credit:** Kevauto, Wikimedia Commons, CC BY-SA 4.0.
- **Single-Photo Limitation:** Because the 3D Ford Ranger was modeled from a single front-three-quarter photograph, hidden exterior surfaces (rear tailgate, rear bumper, undercarriage ladder frame) and internal components (2.3L engine block, 12V battery, driveshaft/differential, fuel tank, cabin seats) are **estimated** and clearly marked with an **Estimated** badge in Exploded View and X-Ray mode.

---

## Manual Test Checklist

Use this checklist during development and before classroom presentation:

### 1. Initial Load & 3D Camera Controls
- [ ] Page loads cleanly with zero console errors or WebGL warnings.
- [ ] Ford Ranger XLT FX4 renders front and center in Saber Metallic Orange matching the front-right 3/4 photo angle, with no UI controls overlapping the vehicle.
- [ ] **Left-click + drag** rotates smoothly around the truck with damping.
- [ ] **Scroll wheel** zooms in and out within comfortable bounds (does not clip inside the ground or disappear into fog).
- [ ] **Reset Camera** button (and pressing `R`) smoothly returns the camera to the default front-3/4 view.

### 2. View Mode Switching (Shaded / Wireframe / X-Ray)
- [ ] Clicking **Wireframe** renders the procedural mesh topology cleanly across all parts.
- [ ] Clicking **X-Ray** makes outer body panels translucent while keeping internal components (Engine Block, 12V Battery, Driveshaft & Differential, Fuel Tank, Cabin Seats & Dash, Ladder Frame) solid and clearly labeled with **Estimated** tags.
- [ ] Clicking **Shaded** restores all original metallic/matte/glass materials cleanly with no leftover transparency or wireframe artifacts.

### 3. Exploded View & Part Labels
- [ ] Clicking **Exploded View** smoothly animates all main assemblies (Front Grille & FX4 Bumper, Sculpted Hood, SuperCab Body & Glass, Pickup Bed & Tailgate, Ladder Frame & Undercarriage, Wheels, and Internal Components) apart.
- [ ] Floating part labels appear over each separated assembly, stay aligned as you rotate/zoom the camera, and clearly mark hidden/internal assemblies with an **Estimated** badge.
- [ ] Clicking **Exploded View** again smoothly reassembles every part back to its exact origin and hides the exploded labels.

### 4. Driving Demo (Simplified Simulation)
- [ ] Clicking **Drive Mode** reveals the test track (speed bumps, suspension ramp, boundary cones), shows the **Driving Controls** keyboard guide, and displays the live speedometer labeled **Simplified Simulation**.
- [ ] If Exploded View was active when entering Drive Mode, the vehicle automatically reassembles before driving.
- [ ] `W` / `↑` accelerates forward (gear `D`), `S` / `↓` decelerates and reverses (gear `R`), `A`/`D` or `←`/`→` steers the front wheels and turns the truck, and `Space` brakes to a stop (gear `P`).
- [ ] Driving over **Speed Bump 1**, **Speed Bump 2**, and the **Suspension Ramp** visibly reacts on the chassis (heave, pitch, roll) and updates the terrain indicator on the speedometer.
- [ ] Follow camera smoothly trails behind the truck while turning and driving.

### 5. Reset, Drawer & Responsive Behavior
- [ ] Pressing `R` (or clicking **Reset Camera**) while in Drive Mode resets the truck back to the start line at `0 km/h`.
- [ ] Exiting **Drive Mode** returns the truck to the origin, restores the studio grid, re-enables `OrbitControls`, and resets the camera smoothly.
- [ ] Clicking **About Project** opens the drawer showing the technical explanation, single-photo limitation callout, and `Kevauto, Wikimedia Commons, CC BY-SA 4.0` credit; clicking **Close**, the backdrop, or pressing `Esc` closes it cleanly.
- [ ] Resizing the browser window (including narrow/mobile widths) keeps the canvas sharp and all controls accessible without clipping.
