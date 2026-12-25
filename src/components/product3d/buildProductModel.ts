import * as THREE from "three";

/**
 * Helper to create a crisp HTML5 Canvas texture for product decals,
 * PCB copper traces, speaker grilles, and branding plates.
 */
function makeCanvasTexture(
  width: number,
  height: number,
  draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void,
  srgb = true
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    draw(ctx, width, height);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  if (srgb) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.needsUpdate = true;
  return tex;
}

function makeWire(
  points: [number, number, number][],
  radius: number,
  color: number
): THREE.Mesh {
  const curve = new THREE.CatmullRomCurve3(
    points.map(([x, y, z]) => new THREE.Vector3(x, y, z))
  );
  const geom = new THREE.TubeGeometry(curve, 24, radius, 10, false);
  const mat = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.55,
    metalness: 0.05,
  });
  const mesh = new THREE.Mesh(geom, mat);
  mesh.castShadow = true;
  return mesh;
}

/**
 * 1. Printed Circuit Boards (PCB) — Navy blue bare board + Emerald assembled PCB
 */
function buildPcbModel(): THREE.Group {
  const group = new THREE.Group();

  const makeBoardTexture = (bg: string, trace: string, silk: string, isAssembled: boolean) =>
    makeCanvasTexture(512, 320, (ctx, w, h) => {
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Copper traces
      ctx.strokeStyle = trace;
      ctx.lineWidth = 3;
      for (let i = 0; i < 18; i++) {
        const y = 26 + i * 15.5;
        ctx.beginPath();
        ctx.moveTo(24, y);
        const midX = 110 + ((i * 37) % 180);
        ctx.lineTo(midX, y);
        ctx.lineTo(midX + 18, y + (i % 2 === 0 ? 10 : -10));
        ctx.lineTo(w - 28, y + (i % 2 === 0 ? 10 : -10));
        ctx.stroke();
      }

      // Gold mounting holes
      const holes: [number, number][] = [
        [24, 24],
        [w - 24, 24],
        [24, h - 24],
        [w - 24, h - 24],
      ];
      for (const [hx, hy] of holes) {
        ctx.fillStyle = "#D4AF37";
        ctx.beginPath();
        ctx.arc(hx, hy, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#18202c";
        ctx.beginPath();
        ctx.arc(hx, hy, 7, 0, Math.PI * 2);
        ctx.fill();
      }

      // Edge header pads
      ctx.fillStyle = "#D8B44A";
      for (let x = 70; x < w - 70; x += 22) {
        ctx.fillRect(x, 10, 10, 14);
        ctx.fillRect(x, h - 24, 10, 14);
      }

      // Center QFP footprint
      ctx.strokeStyle = silk;
      ctx.lineWidth = 2;
      ctx.strokeRect(w / 2 - 58, h / 2 - 52, 116, 104);
      ctx.fillStyle = "#E2C058";
      for (let i = -40; i <= 40; i += 10) {
        ctx.fillRect(w / 2 + i - 2, h / 2 - 66, 4, 12);
        ctx.fillRect(w / 2 + i - 2, h / 2 + 54, 4, 12);
        ctx.fillRect(w / 2 - 72, h / 2 + i - 2, 12, 4);
        ctx.fillRect(w / 2 + 60, h / 2 + i - 2, 12, 4);
      }

      // Subtle silkscreen label
      ctx.fillStyle = silk;
      ctx.font = "bold 16px sans-serif";
      ctx.fillText("GEM PCB", 52, 54);
      if (isAssembled) {
        ctx.font = "12px monospace";
        ctx.fillText("U1  C12  R8", 52, h - 42);
      }
    });

  // Back bare navy PCB
  const navyTex = makeBoardTexture("#0F3B66", "#1D5E96", "rgba(255,255,255,0.7)", false);
  const navyGeo = new THREE.BoxGeometry(2.5, 0.08, 1.45);
  const edgeMat = new THREE.MeshStandardMaterial({ color: "#C6B688", roughness: 0.7 });
  const navyTop = new THREE.MeshStandardMaterial({
    map: navyTex,
    roughness: 0.35,
    metalness: 0.25,
  });
  const navyBoard = new THREE.Mesh(navyGeo, [
    edgeMat,
    edgeMat,
    navyTop,
    navyTop,
    edgeMat,
    edgeMat,
  ]);
  navyBoard.position.set(-0.65, 0.14, -0.78);
  navyBoard.rotation.y = 0.08;
  navyBoard.castShadow = true;
  navyBoard.receiveShadow = true;
  group.add(navyBoard);

  // Front assembled emerald PCB
  const greenTex = makeBoardTexture("#126B3F", "#1E8E53", "rgba(255,255,255,0.8)", true);
  const greenTop = new THREE.MeshStandardMaterial({
    map: greenTex,
    roughness: 0.38,
    metalness: 0.2,
  });
  const greenBoard = new THREE.Mesh(new THREE.BoxGeometry(2.55, 0.08, 1.48), [
    edgeMat,
    edgeMat,
    greenTop,
    greenTop,
    edgeMat,
    edgeMat,
  ]);
  greenBoard.position.set(0.55, 0.14, 0.65);
  greenBoard.rotation.y = -0.05;
  greenBoard.castShadow = true;
  greenBoard.receiveShadow = true;

  // Assemble SMD components onto emerald board
  const icMat = new THREE.MeshStandardMaterial({ color: "#1A1D24", roughness: 0.45, metalness: 0.15 });
  const metalMat = new THREE.MeshStandardMaterial({ color: "#D1D5DB", roughness: 0.25, metalness: 0.9 });
  const goldMat = new THREE.MeshStandardMaterial({ color: "#D4AF37", roughness: 0.3, metalness: 0.85 });
  const capMat = new THREE.MeshStandardMaterial({ color: "#9C713E", roughness: 0.45, metalness: 0.2 });

  const ic1 = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.09, 0.58), icMat);
  ic1.position.set(-0.32, 0.085, 0.02);
  ic1.castShadow = true;
  greenBoard.add(ic1);

  const ic2 = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.42), icMat);
  ic2.position.set(0.48, 0.08, -0.18);
  ic2.castShadow = true;
  greenBoard.add(ic2);

  // Pin header strip
  const headerBase = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.12, 0.14), icMat);
  headerBase.position.set(0.05, 0.1, -0.58);
  greenBoard.add(headerBase);
  for (let i = -3; i <= 3; i++) {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.22, 8), goldMat);
    pin.position.set(0.05 + i * 0.11, 0.16, -0.58);
    greenBoard.add(pin);
  }

  // Round electrolytic caps / inductors
  const coilPositions: [number, number][] = [
    [-0.88, -0.35],
    [-0.88, 0.28],
    [0.92, 0.28],
  ];
  for (const [cx, cz] of coilPositions) {
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.18, 20), icMat);
    cyl.position.set(cx, 0.13, cz);
    cyl.castShadow = true;
    greenBoard.add(cyl);
    const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.02, 20), metalMat);
    capTop.position.set(cx, 0.225, cz);
    greenBoard.add(capTop);
  }

  // Tiny SMD capacitors & resistors
  for (let i = 0; i < 12; i++) {
    const smd = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.04, 0.05), i % 2 === 0 ? capMat : icMat);
    smd.position.set(-0.95 + (i % 6) * 0.36, 0.06, i < 6 ? 0.5 : 0.32);
    greenBoard.add(smd);
  }

  // Corner brass standoffs underneath both boards
  const addStandoffs = (board: THREE.Mesh, w: number, d: number) => {
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const s = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.1, 12), goldMat);
        s.position.set(sx * (w / 2 - 0.13), -0.09, sz * (d / 2 - 0.13));
        board.add(s);
      }
    }
  };
  addStandoffs(navyBoard, 2.5, 1.45);
  addStandoffs(greenBoard, 2.55, 1.48);

  group.add(greenBoard);
  group.position.y = 0.02;
  return group;
}

/**
 * 2. GEM Water Saver Alarm — Black ribbed enclosure, speaker grille, LEDs & branding
 */
function buildWaterSaverAlarmModel(): THREE.Group {
  const group = new THREE.Group();

  const bodyMat = new THREE.MeshStandardMaterial({
    color: "#1B1E24",
    roughness: 0.42,
    metalness: 0.12,
  });
  const glossyMat = new THREE.MeshStandardMaterial({
    color: "#111318",
    roughness: 0.18,
    metalness: 0.25,
  });

  // Main housing
  const mainBody = new THREE.Mesh(new THREE.BoxGeometry(1.75, 2.55, 0.72), bodyMat);
  mainBody.position.y = 1.28;
  mainBody.castShadow = true;
  mainBody.receiveShadow = true;
  group.add(mainBody);

  // Lower horizontal ribs
  for (let i = 0; i < 4; i++) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(1.79, 0.065, 0.76), bodyMat);
    rib.position.y = 0.42 + i * 0.13;
    group.add(rib);
  }

  // Upper vertical ribs
  for (let i = -7; i <= 7; i++) {
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.36, 0.76), bodyMat);
    rib.position.set(i * 0.11, 2.34, 0);
    group.add(rib);
  }

  // Front glossy faceplate texture
  const faceTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#12141A";
    ctx.fillRect(0, 0, w, h);

    // Subtle border highlight
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 5;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    // GEM logo top center
    ctx.fillStyle = "#E5E7EB";
    ctx.beginPath();
    ctx.arc(w / 2, 76, 32, 0, Math.PI * 2);
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#E5E7EB";
    ctx.stroke();
    ctx.font = "bold 44px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("GEM", w / 2, 160);

    // LED rings & labels
    ctx.font = "bold 21px sans-serif";
    ctx.fillStyle = "#E5E7EB";
    ctx.fillText("POWER", 102, 62);
    ctx.fillText("ON", 102, 148);
    ctx.beginPath();
    ctx.arc(102, 98, 22, 0, Math.PI * 2);
    ctx.fillStyle = "#EF4444";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#E5E7EB";
    ctx.stroke();

    ctx.fillStyle = "#E5E7EB";
    ctx.fillText("TANK", w - 102, 62);
    ctx.fillText("FULL", w - 102, 148);
    ctx.beginPath();
    ctx.arc(w - 102, 98, 22, 0, Math.PI * 2);
    ctx.fillStyle = "#22C55E";
    ctx.fill();
    ctx.strokeStyle = "#E5E7EB";
    ctx.stroke();

    // Save water icon badge
    ctx.strokeStyle = "#E5E7EB";
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 328, 86, 118);
    ctx.fillStyle = "#E5E7EB";
    ctx.font = "bold 18px sans-serif";
    ctx.fillText("SAVE", 85, 412);
    ctx.fillText("WATER", 85, 434);
    ctx.beginPath();
    ctx.arc(85, 366, 16, 0, Math.PI * 2);
    ctx.fill();

    // Metallic speaker grille background ring
    ctx.beginPath();
    ctx.arc(w / 2, 318, 126, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.setLineDash([8, 8]);
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.setLineDash([]);
  });

  const facePlate = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 1.48, 0.16),
    [
      glossyMat,
      glossyMat,
      glossyMat,
      glossyMat,
      new THREE.MeshStandardMaterial({ map: faceTex, roughness: 0.22, metalness: 0.18 }),
      glossyMat,
    ]
  );
  facePlate.position.set(0, 1.42, 0.36);
  group.add(facePlate);

  // Silver perforated dome speaker grille
  const grilleTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#A9AFB8";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#1E2128";
    for (let y = 10; y < h; y += 16) {
      for (let x = 10; x < w; x += 16) {
        const dx = x + ((y / 16) % 2 === 0 ? 0 : 8);
        ctx.beginPath();
        ctx.arc(dx, y, 4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  });
  const grille = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.45),
    new THREE.MeshStandardMaterial({ map: grilleTex, roughness: 0.3, metalness: 0.85 })
  );
  grille.rotation.x = Math.PI / 2;
  grille.position.set(0, 1.24, 0.39);
  group.add(grille);

  // Glowing LED accents protruding slightly
  const redLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.052, 16, 16),
    new THREE.MeshStandardMaterial({
      color: "#FF3B30",
      emissive: "#FF2A1F",
      emissiveIntensity: 1.4,
      roughness: 0.2,
    })
  );
  redLed.position.set(-0.45, 1.87, 0.435);
  group.add(redLed);

  const greenLed = new THREE.Mesh(
    new THREE.SphereGeometry(0.052, 16, 16),
    new THREE.MeshStandardMaterial({
      color: "#34C759",
      emissive: "#22C55E",
      emissiveIntensity: 0.8,
      roughness: 0.2,
    })
  );
  greenLed.position.set(0.45, 1.87, 0.435);
  group.add(greenLed);

  // Bottom white product label strip
  const bottomTex = makeCanvasTexture(512, 96, (ctx, w, h) => {
    ctx.fillStyle = "#1B1E24";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#F3F4F6";
    ctx.font = "bold 46px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("Water Saver Alarm", w / 2, h / 2);
  });
  const bottomLabel = new THREE.Mesh(
    new THREE.PlaneGeometry(1.62, 0.28),
    new THREE.MeshStandardMaterial({ map: bottomTex, roughness: 0.45 })
  );
  bottomLabel.position.set(0, 0.2, 0.365);
  group.add(bottomLabel);

  // Side wire lead exiting from base
  group.add(makeWire([[0.55, 0.14, -0.36], [0.8, 0.08, -0.6], [1.1, 0.04, -0.78]], 0.025, 0x1e2024));

  return group;
}

/**
 * 3. GEM Electronic Hooter — White vented box + black cylindrical top buzzer + leads
 */
function buildHooterModel(): THREE.Group {
  const group = new THREE.Group();

  const whiteBoxMat = new THREE.MeshStandardMaterial({
    color: "#E8E6DF",
    roughness: 0.48,
    metalness: 0.05,
  });
  const blackMat = new THREE.MeshStandardMaterial({
    color: "#1B1D22",
    roughness: 0.35,
    metalness: 0.14,
  });
  const steelMat = new THREE.MeshStandardMaterial({
    color: "#CBD5E1",
    roughness: 0.25,
    metalness: 0.9,
  });

  // Base flange plate
  const flange = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.12, 1.55), whiteBoxMat);
  flange.position.y = 0.06;
  flange.castShadow = true;
  flange.receiveShadow = true;
  group.add(flange);

  // Front decal texture
  const labelTex = makeCanvasTexture(512, 220, (ctx, w, h) => {
    ctx.fillStyle = "#E8E6DF";
    ctx.fillRect(0, 0, w, h);

    // Side vent slots
    ctx.fillStyle = "#C9C6BD";
    for (const x of [36, 56, 76, w - 92, w - 72, w - 52]) {
      ctx.fillRect(x, 34, 10, 152);
    }

    // Center white sticker
    ctx.fillStyle = "#F5F5F7";
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 3;
    ctx.fillRect(w / 2 - 90, 26, 180, 168);
    ctx.strokeRect(w / 2 - 90, 26, 180, 168);

    ctx.fillStyle = "#1E293B";
    ctx.font = "bold 46px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("GEM", w / 2, 95);
    ctx.font = "bold 30px sans-serif";
    ctx.fillText("HOOTER", w / 2, 150);
  });

  const box = new THREE.Mesh(new THREE.BoxGeometry(2.25, 0.85, 1.38), [
    whiteBoxMat,
    whiteBoxMat,
    whiteBoxMat,
    whiteBoxMat,
    new THREE.MeshStandardMaterial({ map: labelTex, roughness: 0.45 }),
    whiteBoxMat,
  ]);
  box.position.y = 0.54;
  box.castShadow = true;
  box.receiveShadow = true;
  group.add(box);

  // Top black cylindrical buzzer housing
  const buzzer = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.72, 0.56, 40), blackMat);
  buzzer.position.y = 1.24;
  buzzer.castShadow = true;
  group.add(buzzer);

  // Top recessed metallic acoustic port
  const portRing = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.04, 14, 32), blackMat);
  portRing.rotation.x = Math.PI / 2;
  portRing.position.y = 1.52;
  group.add(portRing);

  const piezo = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.04, 24), steelMat);
  piezo.position.y = 1.44;
  group.add(piezo);

  // Top faint GEM stamp
  const topTex = makeCanvasTexture(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#1B1D22";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#9CA3AF";
    ctx.font = "bold 36px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("GEM", w / 2, 68);
  });
  const topCap = new THREE.Mesh(
    new THREE.CircleGeometry(0.64, 40),
    new THREE.MeshStandardMaterial({ map: topTex, roughness: 0.38, metalness: 0.15 })
  );
  topCap.rotation.x = -Math.PI / 2;
  topCap.position.y = 1.525;
  group.add(topCap);

  // Side mounting ears + stainless screws
  for (const sx of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.1, 0.34), blackMat);
    ear.position.set(sx * 0.78, 1.01, 0);
    group.add(ear);

    const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.06, 16), steelMat);
    screw.position.set(sx * 0.78, 1.07, 0);
    group.add(screw);
  }

  // Red & black wire leads emerging from left side
  group.add(
    makeWire(
      [
        [-1.12, 0.35, 0.05],
        [-1.55, 0.25, 0.15],
        [-2.05, 0.09, 0.35],
        [-2.38, 0.05, 0.55],
      ],
      0.025,
      0xdc2626
    )
  );
  group.add(
    makeWire(
      [
        [-1.12, 0.3, -0.05],
        [-1.55, 0.18, -0.02],
        [-2.02, 0.06, 0.14],
        [-2.32, 0.04, 0.28],
      ],
      0.025,
      0x1a1c20
    )
  );

  return group;
}

/**
 * 4. Electronic Coils — Yellow-sleeved drum-core inductors with tinned leads
 */
function buildCoilsModel(): THREE.Group {
  const group = new THREE.Group();

  const yellowMat = new THREE.MeshStandardMaterial({
    color: "#E8C236",
    roughness: 0.42,
    metalness: 0.06,
  });
  const ferriteMat = new THREE.MeshStandardMaterial({
    color: "#33373F",
    roughness: 0.65,
    metalness: 0.25,
  });
  const leadMat = new THREE.MeshStandardMaterial({
    color: "#D1D5DB",
    roughness: 0.2,
    metalness: 0.92,
  });

  const makeOneCoil = () => {
    const coil = new THREE.Group();

    // Drum body (sleek lathe profile mimicking heat-shrink sleeve over drum ferrite core)
    const pts = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.24, 0.0),
      new THREE.Vector2(0.26, 0.06),
      new THREE.Vector2(0.24, 0.16),
      new THREE.Vector2(0.20, 0.26),
      new THREE.Vector2(0.20, 0.40),
      new THREE.Vector2(0.24, 0.48),
      new THREE.Vector2(0.25, 0.56),
      new THREE.Vector2(0.21, 0.60),
      new THREE.Vector2(0.0, 0.60),
    ];
    const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 32), yellowMat);
    body.castShadow = true;
    body.receiveShadow = true;
    coil.add(body);

    const coreCap = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.03, 24), ferriteMat);
    coreCap.position.y = 0.605;
    coil.add(coreCap);

    // Dual tinned metal leads
    for (const lx of [-0.09, 0.09]) {
      const lead = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.78, 12), leadMat);
      lead.position.set(lx, -0.36, 0);
      lead.rotation.z = lx < 0 ? -0.1 : 0.1;
      lead.castShadow = true;
      coil.add(lead);
    }

    return coil;
  };

  // Radial star cluster matching the studio photo
  const count = 6;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + 0.35;
    const c = makeOneCoil();
    const r = 1.05;
    c.position.set(Math.cos(angle) * r, 0.28, Math.sin(angle) * r);
    c.rotation.order = "YXZ";
    c.rotation.y = -angle + Math.PI / 2;
    c.rotation.x = Math.PI / 2;
    group.add(c);
  }

  return group;
}

/**
 * 5. GEM LED Lights (B22 Bulbs) — Trio of bulbs including one softly lit warm bulb
 */
function buildLedBulbsModel(): THREE.Group {
  const group = new THREE.Group();

  const bodyMat = new THREE.MeshStandardMaterial({
    color: "#F3F4F6",
    roughness: 0.35,
    metalness: 0.05,
  });
  const baseMat = new THREE.MeshStandardMaterial({
    color: "#C4C9D2",
    roughness: 0.24,
    metalness: 0.9,
  });
  const collarTex = makeCanvasTexture(512, 96, (ctx, w, h) => {
    ctx.fillStyle = "#F3F4F6";
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#1F2937";
    ctx.font = "bold 40px sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("GEM", w / 2, h / 2);
    ctx.fillText("GEM", 75, h / 2);
    ctx.fillText("GEM", w - 75, h / 2);
  });

  const makeBulb = (lit: boolean) => {
    const bulb = new THREE.Group();

    // B22 metallic bayonet cap
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.25, 0.44, 28), baseMat);
    cap.position.y = 0.22;
    cap.castShadow = true;
    bulb.add(cap);

    for (const px of [-1, 1]) {
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.14, 10), baseMat);
      pin.rotation.z = Math.PI / 2;
      pin.position.set(px * 0.28, 0.24, 0);
      bulb.add(pin);
    }

    // Tapered ribbed heatsink body
    const pts = [
      new THREE.Vector2(0.27, 0.44),
      new THREE.Vector2(0.32, 0.6),
      new THREE.Vector2(0.42, 0.85),
      new THREE.Vector2(0.55, 1.18),
      new THREE.Vector2(0.59, 1.32),
      new THREE.Vector2(0.0, 1.32),
    ];
    const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 32), bodyMat);
    body.castShadow = true;
    bulb.add(body);

    // Subtle vertical heatsink ribs
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      const fin = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.62, 0.07), bodyMat);
      fin.position.set(Math.cos(a) * 0.46, 0.94, Math.sin(a) * 0.46);
      fin.rotation.y = -a + Math.PI / 2;
      fin.rotation.x = -0.35;
      bulb.add(fin);
    }

    // Branded neck collar
    const collar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.60, 0.57, 0.2, 32, 1, true),
      new THREE.MeshStandardMaterial({ map: collarTex, roughness: 0.35 })
    );
    collar.position.y = 1.3;
    bulb.add(collar);

    // Frosted polycarbonate dome diffuser
    const domeMat = lit
      ? new THREE.MeshPhysicalMaterial({
          color: "#FFF6DE",
          emissive: "#FFD98A",
          emissiveIntensity: 0.85,
          roughness: 0.3,
          transmission: 0.08,
        })
      : new THREE.MeshPhysicalMaterial({
          color: "#F8FAFC",
          roughness: 0.38,
          metalness: 0.02,
          clearcoat: 0.25,
        });
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.6, 36, 24, 0, Math.PI * 2, 0, Math.PI * 0.68),
      domeMat
    );
    dome.position.y = 1.62;
    dome.castShadow = true;
    bulb.add(dome);

    return bulb;
  };

  const b1 = makeBulb(false);
  b1.position.set(-0.95, 0, 0.15);
  group.add(b1);

  const b2 = makeBulb(true);
  b2.position.set(0.95, 0, -0.05);
  group.add(b2);

  // Subtle warm point light inside the lit bulb
  const warmLight = new THREE.PointLight(0xffe09c, 1.4, 4.5);
  warmLight.position.set(0.95, 1.65, 0.1);
  group.add(warmLight);

  // Resting angled bulb in front
  const b3 = makeBulb(false);
  b3.position.set(-0.18, 0.42, 0.92);
  b3.rotation.z = -1.18;
  b3.rotation.y = 0.25;
  group.add(b3);

  return group;
}

/**
 * 6. Panel-Mount Electronic Buzzer — Compact round flanged black buzzer + wire leads
 */
function buildPanelBuzzerModel(): THREE.Group {
  const group = new THREE.Group();

  const housingMat = new THREE.MeshStandardMaterial({
    color: "#1B1D22",
    roughness: 0.36,
    metalness: 0.12,
  });

  // Top concentric-ribbed surface texture
  const topTex = makeCanvasTexture(512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#1C1F24";
    ctx.fillRect(0, 0, w, h);

    for (let r = 80; r < 236; r += 10) {
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, r, 0, Math.PI * 2);
      ctx.strokeStyle = r % 20 === 0 ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.4)";
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.font = "bold 36px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("GEM", w / 2, 108);
  });

  // Main cylindrical housing
  const body = new THREE.Mesh(
    new THREE.CylinderGeometry(1.0, 1.05, 0.85, 48),
    [
      housingMat,
      new THREE.MeshStandardMaterial({ map: topTex, roughness: 0.34, metalness: 0.16 }),
      housingMat,
    ]
  );
  body.position.y = 0.43;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Recessed acoustic center chamber
  const chamber = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.28, 0.08, 32),
    new THREE.MeshStandardMaterial({ color: "#0D0F12", roughness: 0.6 })
  );
  chamber.position.y = 0.83;
  group.add(chamber);

  const piezo = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.18, 0.03, 24),
    new THREE.MeshStandardMaterial({ color: "#D4AF37", roughness: 0.3, metalness: 0.88 })
  );
  piezo.position.y = 0.81;
  group.add(piezo);

  // Dual rounded mounting flanges with screw holes
  const flangeShape = new THREE.Shape();
  flangeShape.moveTo(-1.55, -0.3);
  flangeShape.absarc(-1.45, 0, 0.36, Math.PI * 0.5, Math.PI * 1.5, false);
  flangeShape.lineTo(1.45, -0.36);
  flangeShape.absarc(1.45, 0, 0.36, -Math.PI * 0.5, Math.PI * 0.5, false);
  flangeShape.closePath();

  const holeL = new THREE.Path();
  holeL.absarc(-1.44, 0, 0.14, 0, Math.PI * 2, true);
  flangeShape.holes.push(holeL);

  const holeR = new THREE.Path();
  holeR.absarc(1.44, 0, 0.14, 0, Math.PI * 2, true);
  flangeShape.holes.push(holeR);

  const flangeGeo = new THREE.ExtrudeGeometry(flangeShape, {
    depth: 0.2,
    bevelEnabled: true,
    bevelThickness: 0.03,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  flangeGeo.rotateX(Math.PI / 2);
  const flange = new THREE.Mesh(flangeGeo, housingMat);
  flange.position.y = 0.22;
  flange.castShadow = true;
  flange.receiveShadow = true;
  group.add(flange);

  // Red & black trailing leads
  group.add(
    makeWire(
      [
        [0.14, 0.12, 0.98],
        [0.18, 0.07, 1.45],
        [-0.08, 0.04, 1.95],
        [-0.45, 0.04, 2.2],
      ],
      0.038,
      0xdc2626
    )
  );
  group.add(
    makeWire(
      [
        [-0.12, 0.12, 0.98],
        [-0.14, 0.06, 1.42],
        [-0.38, 0.04, 1.88],
        [-0.72, 0.04, 2.08],
      ],
      0.038,
      0x181a1f
    )
  );

  return group;
}

/**
 * 7. Water Level Float Sensor Assembly — White float ball, brass rod, cream valve, red washer
 */
function buildFloatSensorModel(): THREE.Group {
  const group = new THREE.Group();

  const ballMat = new THREE.MeshPhysicalMaterial({
    color: "#F8FAFC",
    roughness: 0.28,
    metalness: 0.0,
    transmission: 0.12,
    clearcoat: 0.2,
  });
  const brassMat = new THREE.MeshStandardMaterial({
    color: "#B59753",
    roughness: 0.3,
    metalness: 0.85,
  });
  const creamMat = new THREE.MeshStandardMaterial({
    color: "#EFE5CB",
    roughness: 0.42,
    metalness: 0.04,
  });
  const redWasherMat = new THREE.MeshStandardMaterial({
    color: "#D92D20",
    roughness: 0.5,
    metalness: 0.05,
  });

  // Assembly group tilted naturally like the studio shot
  const asm = new THREE.Group();

  // Translucent white float ball
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.56, 36, 28), ballMat);
  ball.position.set(-1.35, 0.58, 0);
  ball.castShadow = true;
  ball.receiveShadow = true;
  asm.add(ball);

  // Brass collar on ball
  const ballCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.18, 20), creamMat);
  ballCollar.rotation.z = Math.PI / 2;
  ballCollar.position.set(-0.78, 0.58, 0);
  asm.add(ballCollar);

  // Brass rod
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.55, 20), brassMat);
  rod.rotation.z = Math.PI / 2;
  rod.position.set(0.05, 0.58, 0);
  rod.castShadow = true;
  asm.add(rod);

  // Valve pivot body
  const pivot = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.32, 0.34), creamMat);
  pivot.position.set(0.95, 0.52, 0);
  pivot.castShadow = true;
  asm.add(pivot);

  const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.38, 12), new THREE.MeshStandardMaterial({ color: "#1E293B", roughness: 0.5 }));
  pin.rotation.x = Math.PI / 2;
  pin.position.set(0.86, 0.58, 0);
  asm.add(pin);

  // Threaded stem downward
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.92, 24), creamMat);
  stem.position.set(1.18, 0.14, 0);
  stem.rotation.z = -0.35;
  stem.castShadow = true;
  asm.add(stem);

  // Signature red sealing washer
  const washer = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.075, 28), redWasherMat);
  washer.position.set(1.22, 0.06, 0);
  washer.rotation.z = -0.35;
  washer.castShadow = true;
  asm.add(washer);

  // Hex mounting nut
  const hexNut = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.16, 6), creamMat);
  hexNut.position.set(1.3, -0.14, 0);
  hexNut.rotation.z = -0.35;
  asm.add(hexNut);

  // Trailing black wire lead
  asm.add(
    makeWire(
      [
        [1.36, -0.28, 0.02],
        [1.45, -0.62, 0.15],
        [1.1, -0.78, 0.42],
        [0.45, -0.74, 0.55],
      ],
      0.026,
      0x181b20
    )
  );

  asm.position.set(0.15, 0.85, 0);
  asm.rotation.z = -0.14;
  group.add(asm);

  return group;
}

/**
 * Fallback clean geometric emblem block for future catalog items.
 */
function buildFallbackModel(): THREE.Group {
  const group = new THREE.Group();
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(1.1, 1.15, 0.35, 36),
    new THREE.MeshStandardMaterial({ color: "#861B49", roughness: 0.32, metalness: 0.3 })
  );
  base.position.y = 0.6;
  base.castShadow = true;
  group.add(base);
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.8, 0.08, 16, 48),
    new THREE.MeshStandardMaterial({ color: "#D4AA37", roughness: 0.25, metalness: 0.85 })
  );
  ring.position.y = 0.82;
  ring.rotation.x = Math.PI / 2;
  group.add(ring);
  return group;
}

export interface ProductModelConfig {
  group: THREE.Group;
  cameraPosition: [number, number, number];
  target: [number, number, number];
}

export function buildProductModel(slug: string): ProductModelConfig {
  switch (slug) {
    case "printed-circuit-boards-pcb":
      return {
        group: buildPcbModel(),
        cameraPosition: [3.2, 2.7, 3.6],
        target: [0, 0.15, 0],
      };
    case "gem-water-saver-alarm":
      return {
        group: buildWaterSaverAlarmModel(),
        cameraPosition: [2.3, 1.9, 4.1],
        target: [0, 1.28, 0],
      };
    case "gem-electronic-hooter":
      return {
        group: buildHooterModel(),
        cameraPosition: [2.6, 2.2, 3.8],
        target: [-0.15, 0.72, 0],
      };
    case "electronic-inductor-coils":
      return {
        group: buildCoilsModel(),
        cameraPosition: [0.6, 3.4, 3.1],
        target: [0, 0.25, 0],
      };
    case "gem-led-bulbs":
      return {
        group: buildLedBulbsModel(),
        cameraPosition: [2.4, 2.3, 4.5],
        target: [0, 1.0, 0.15],
      };
    case "panel-mount-electronic-buzzer":
      return {
        group: buildPanelBuzzerModel(),
        cameraPosition: [2.6, 2.3, 3.6],
        target: [-0.08, 0.45, 0.3],
      };
    case "water-level-float-sensor-valve":
      return {
        group: buildFloatSensorModel(),
        cameraPosition: [1.4, 2.1, 4.5],
        target: [0.05, 0.95, 0],
      };
    default:
      return {
        group: buildFallbackModel(),
        cameraPosition: [2.5, 2.2, 3.5],
        target: [0, 0.6, 0],
      };
  }
}
