import * as THREE from './three.module.min.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const TAU = Math.PI * 2;
const STOP_Y = 0.085;
const looks = {
  silver: {
    bed: '#abc0d0',
    rim: '#c0ccd7',
    base: '#253f67',
    inset: '#5274ac',
    leaf: ['#092c54', '#123d70', '#1e5593', '#2d6ca6'],
    bark: '#3b5269',
    rock: '#8599af',
    pale: '#cfdeeb',
    route: '#235ed9',
    plaque: '#dae7f0',
    text: '#14325f',
    pool: '#477fab',
    metal: '#adc3db',
    grass: '#547b80',
    lamp: '#9fe7ff',
    light: '#fff4e0'
  },
  moon: {
    bed: '#475c7d',
    rim: '#99b1d2',
    base: '#12264a',
    inset: '#4774be',
    leaf: ['#173768', '#25498d', '#3761a8', '#5386cb'],
    bark: '#7791b0',
    rock: '#6e86ad',
    pale: '#bbd4ee',
    route: '#8edaff',
    plaque: '#354d70',
    text: '#e1f4ff',
    pool: '#203f80',
    metal: '#b5d2f4',
    grass: '#6782bc',
    lamp: '#a6f3ff',
    light: '#b2d7ff'
  },
  blueprint: {
    bed: '#4276a9',
    rim: '#9fc4e3',
    base: '#173e70',
    inset: '#6fa3cc',
    leaf: ['#34669b', '#3a74b0', '#427fb9', '#5593c4'],
    bark: '#c1ddf2',
    rock: '#608cb6',
    pale: '#bad8ec',
    route: '#e0f5ff',
    plaque: '#346399',
    text: '#ffffff',
    pool: '#326a9c',
    metal: '#beddf0',
    grass: '#8db8db',
    lamp: '#defbff',
    light: '#e7f7ff'
  }
};

function seedRandom(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const texture = new THREE.CanvasTexture(c);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function roundedSlab(width, depth, thickness, radius, bevel) {
  const x = -width / 2,
    z = -depth / 2,
    r = radius;
  const shape = new THREE.Shape();
  shape.moveTo(x + r, z);
  shape.lineTo(-x - r, z);
  shape.quadraticCurveTo(-x, z, -x, z + r);
  shape.lineTo(-x, -z - r);
  shape.quadraticCurveTo(-x, -z, -x - r, -z);
  shape.lineTo(x + r, -z);
  shape.quadraticCurveTo(x, -z, x, -z - r);
  shape.lineTo(x, z + r);
  shape.quadraticCurveTo(x, z, x + r, z);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    steps: 1,
    curveSegments: 5,
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: bevel,
    bevelThickness: bevel
  });
  return geo.rotateX(-Math.PI / 2);
}

// Repeated leaves, stones, and robot-independent details share draw calls.
function instances(parent) {
  const batches = new Map();
  const transform = new THREE.Object3D();
  function add(shape, material, position, scale, rotation, color) {
    const key = shape.uuid + material.uuid;
    if (!batches.has(key)) batches.set(key, { shape, material, items: [] });
    transform.position.copy(position);
    transform.scale.copy(scale);
    transform.quaternion.identity();
    if (rotation?.isQuaternion) transform.quaternion.copy(rotation);
    else if (rotation) transform.rotation.set(rotation.x, rotation.y, rotation.z);
    transform.updateMatrix();
    batches.get(key).items.push([transform.matrix.clone(), color]);
  }
  function finish() {
    for (const { shape, material, items } of batches.values()) {
      const mesh = new THREE.InstancedMesh(shape, material, items.length);
      for (let i = 0; i < items.length; i++) {
        mesh.setMatrixAt(i, items[i][0]);
        if (items[i][1]) mesh.setColorAt(i, new THREE.Color(items[i][1]));
      }
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
    }
  }
  return { add, finish };
}

function studio(renderer) {
  const tex = canvasTexture(512, 256, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#ffffff');
    sky.addColorStop(0.46, '#d9e9fa');
    sky.addColorStop(0.52, '#455779');
    sky.addColorStop(0.68, '#8191a6');
    sky.addColorStop(1, '#a2afbe');
    g.fillStyle = sky;
    g.fillRect(0, 0, w, h);
    for (const [x, width] of [
      [18, 34],
      [105, 65],
      [360, 45]
    ]) {
      g.fillStyle = '#ffffff';
      g.fillRect(x, 35, width, 93);
    }
    g.fillStyle = '#172f52';
    g.fillRect(254, 78, 52, 102);
  });
  tex.mapping = THREE.EquirectangularReflectionMapping;
  const generator = new THREE.PMREMGenerator(renderer);
  const env = generator.fromEquirectangular(tex);
  tex.dispose();
  generator.dispose();
  return env;
}

function makeTerrain(scene, style, stops) {
  const p = looks[style],
    random = seedRandom(8283);
  const group = new THREE.Group();
  scene.add(group);
  const material = (color, metalness = 0, roughness = 0.65) =>
    new THREE.MeshStandardMaterial({ color, metalness, roughness });
  const m = {};
  for (const key of [
    'bed',
    'rim',
    'base',
    'inset',
    'bark',
    'rock',
    'pale',
    'route',
    'plaque',
    'pool',
    'metal',
    'grass',
    'lamp'
  ])
    m[key] = material(p[key]);
  m.rim.metalness = 0.65;
  m.metal.metalness = 0.84;
  m.metal.roughness = 0.23;
  m.rock.flatShading = true;
  m.pool.metalness = 0.62;
  m.pool.roughness = 0.19;
  m.route.emissive.set(p.route);
  m.route.emissiveIntensity = style === 'moon' ? 0.55 : 0.12;
  m.lamp.emissive.set(p.lamp);
  m.lamp.emissiveIntensity = 0.7;
  const leafMat = material('#ffffff', 0.16, 0.73);
  const shape = {
    ball: new THREE.SphereGeometry(1, 16, 11),
    stone: new THREE.IcosahedronGeometry(1, 1),
    leaf: new THREE.IcosahedronGeometry(1, 0),
    rod: new THREE.CylinderGeometry(1, 1, 1, 9),
    contour: new THREE.TorusGeometry(1, 0.012, 4, 36).rotateX(Math.PI / 2),
    branch: new THREE.CylinderGeometry(0.69, 1, 1, 9),
    box: new THREE.BoxGeometry(1, 1, 1)
  };
  const batch = instances(group);
  const mesh = (geo, mat, x, y, z) => {
    const obj = new THREE.Mesh(geo, mat);
    obj.position.set(x, y, z);
    obj.castShadow = true;
    obj.receiveShadow = true;
    group.add(obj);
    return obj;
  };
  function line(a, b, r, mat, taper = false) {
    const delta = b.clone().sub(a);
    batch.add(
      taper ? shape.branch : shape.rod,
      mat,
      a.clone().lerp(b, 0.5),
      V(r, delta.length(), r),
      new THREE.Quaternion().setFromUnitVectors(UP, delta.normalize())
    );
  }
  function ring(x, y, z, r, tube, mat, flat = false) {
    const geo = new THREE.TorusGeometry(r, tube, 8, 80);
    if (flat) geo.rotateX(Math.PI / 2);
    return mesh(geo, mat, x, y, z);
  }
  function ellipse(x, z, rx, rz, mat, y = 0.06) {
    batch.add(shape.rod, mat, V(x, y, z), V(rx, 0.05, rz));
  }

  mesh(roundedSlab(12.9, 7.7, 0.34, 0.73, 0.09), m.base, 0, -0.71, 0);
  mesh(roundedSlab(12.94, 7.74, 0.07, 0.73, 0.055), m.inset, 0, -0.42, 0);
  mesh(roundedSlab(13.03, 7.83, 0.19, 0.75, 0.085), m.rim, 0, -0.34, 0);
  mesh(roundedSlab(12.72, 7.52, 0.075, 0.64, 0.04), m.bed, 0, -0.1, 0);

  // Raked gravel is a single, repeatable texture mapped over the whole tray.
  const gravel = canvasTexture(1024, 600, (g, w, h) => {
    g.clearRect(0, 0, w, h);
    g.strokeStyle = style === 'blueprint' ? '#d2eeff55' : '#526d8b40';
    g.lineWidth = 1.0;
    for (let y = -45; y < h + 45; y += style === 'blueprint' ? 36 : 6) {
      g.beginPath();
      for (let x = 0; x <= w; x += 5) {
        const wave =
          style === 'blueprint' ? 0 : 12 * Math.sin(x * 0.012 + y * 0.008) + 10 * Math.cos(x * 0.009 - y * 0.006);
        if (x === 0) g.moveTo(x, y + wave);
        else g.lineTo(x, y + wave);
      }
      g.stroke();
    }
    if (style === 'blueprint') {
      for (let x = 0; x < w; x += 36) {
        g.beginPath();
        g.moveTo(x, 0);
        g.lineTo(x, h);
        g.stroke();
      }
    } else
      for (let i = 0; i < 40000; i++) {
        g.fillStyle = i % 2 ? '#38587824' : '#ffffff65';
        g.fillRect(random() * w, random() * h, 1, 1);
      }
  });
  const gravelMesh = mesh(
    new THREE.PlaneGeometry(12.18, 7.12).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: gravel, transparent: true, depthWrite: false }),
    0,
    0.018,
    0
  );
  gravelMesh.castShadow = false;
  const shadowTexture = canvasTexture(128, 128, (g, w, h) => {
    const rad = g.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
    rad.addColorStop(0, 'rgba(17,39,73,.55)');
    rad.addColorStop(0.5, 'rgba(30,56,86,.25)');
    rad.addColorStop(1, 'rgba(40,69,98,0)');
    g.fillStyle = rad;
    g.fillRect(0, 0, w, h);
  });
  const shade = new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false });
  const shadePlane = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const shadow = (x, y, z, w, d) => {
    const s = mesh(shadePlane, shade, x, y, z);
    s.scale.set(w, 1, d);
    s.castShadow = false;
    return s;
  };
  shadow(0.55, -0.88, 0.65, 17.6, 11.4);
  function stones(x, z, count, spread, large = false) {
    for (let j = 0; j < count; j++) {
      const a = random() * TAU,
        dist = random() * spread;
      const sz = (0.12 + random() * 0.3) * (large ? 1.5 : 1);
      batch.add(
        shape.stone,
        j % 4 ? m.rock : m.pale,
        V(x + Math.cos(a) * dist, sz * 0.36, z + Math.sin(a) * dist * 0.65),
        V(sz, sz * (0.55 + random() * 0.5), sz * (0.55 + random() * 0.55)),
        V(random() * 0.4, random() * 6, 0.25)
      );
    }
  }
  function grasses(x, z, radius, count) {
    for (let i = 0; i < count; i++) {
      const a = random() * TAU,
        r = radius * Math.sqrt(random()),
        h = 0.13 + random() * 0.31;
      batch.add(
        shape.leaf,
        m.grass,
        V(x + Math.cos(a) * r, h * 0.55, z + Math.sin(a) * r * 0.75),
        V(0.011, h * 0.9, 0.022),
        V(0.15 + random() * 0.4, random() * 6, 0.1 + random() * 0.38)
      );
    }
  }
  function tree(x, z, s, colors, seedTurn) {
    const local = (a, b, c) => V(x + a * s, 0.05 + b * s, z + c * s);
    shadow(x, 0.034, z, 3.4 * s, 2.2 * s);
    const trunk = [
      local(0, 0, 0),
      local(-0.1, 0.52, 0.05),
      local(0.24, 1.02, 0.12),
      local(0.47, 1.45, 0),
      local(0.22, 1.92, -0.04),
      local(0.31, 2.32, -0.02)
    ];
    for (let i = 0; i < trunk.length - 1; i++) line(trunk[i], trunk[i + 1], (0.17 - 0.026 * i) * s, m.bark, true);
    for (let k = 0; k < 7; k++) {
      const a = k * 2.55 + seedTurn;
      const level = [1, 2, 2, 3, 3, 4, 5][k];
      const width = (1.47 - k * 0.153) * s;
      const start = trunk[level];
      const end = start.clone().add(V(Math.cos(a) * width, 0.13 * s, Math.sin(a) * width * 0.72));
      const elbow = start
        .clone()
        .lerp(end, 0.48)
        .add(V(0, -0.13 * s, 0));
      line(start, elbow, 0.081 * s, m.bark, true);
      line(elbow, end, 0.052 * s, m.bark, true);
      for (let c = 0; c < 5; c++) {
        const b = a + c * 1.54;
        const center = end
          .clone()
          .add(V(Math.cos(b) * 0.32 * s, 0.18 * s + random() * 0.09 * s, Math.sin(b) * 0.28 * s));
        line(end, center, 0.026 * s, m.bark, true);
        if (style === 'blueprint') {
          // Horizontal canopy sections turn the planting into a drafting study.
          for (let layer = 0; layer < 3; layer++) {
            const y = layer * 0.065 * s;
            batch.add(
              shape.contour,
              m.pale,
              center.clone().add(V(0, y, 0)),
              V((0.56 - layer * 0.09) * s, 1, (0.4 - layer * 0.055) * s)
            );
          }
          continue;
        }
        batch.add(
          shape.stone,
          leafMat,
          center,
          V(0.47 * s, 0.11 * s, 0.35 * s),
          V(0.04, random() * 3, 0.06),
          colors[(k + c) % colors.length]
        );
        // Flattened, outward-pointing sprays give each branch a distinct canopy.
        for (let j = 0; j < 150; j++) {
          const phi = random() * TAU,
            dist = Math.sqrt(random()),
            peak = 1 - dist * dist;
          const pos = center
            .clone()
            .add(
              V(
                Math.cos(phi) * dist * 0.65 * s,
                (peak * 0.14 + (random() - 0.5) * 0.12) * s,
                Math.sin(phi) * dist * 0.45 * s
              )
            );
          const size = (0.055 + random() * 0.095) * s;
          batch.add(
            shape.leaf,
            leafMat,
            pos,
            V(size * 0.38, size * 0.38, size * 1.33),
            V(-0.3 + random() * 0.55, 1.57 - phi, random() * 0.3),
            colors[Math.floor(random() * colors.length)]
          );
        }
      }
    }
    stones(x, z, 10, s * 0.75);
    grasses(x, z, s, 65);
  }
  tree(-4.3, -1.67, 1.38, p.leaf, 0.3);
  tree(0.18, -2.4, 0.94, style === 'silver' ? ['#799cba', '#b0c7d9', '#93b5c6', '#d5e1e5'] : p.leaf, 1.5);
  // A low planting at the front keeps every year visible from the camera.
  grasses(4.55, 2.55, 1.04, 200);
  stones(-4.9, -0.65, 7, 0.7, true);
  stones(3.6, 2.33, 8, 0.8, true);
  stones(-1.7, -2.9, 7, 0.7);
  for (const [x, z, r] of [
    [-5.25, 2.63, 0.68],
    [-4.4, -2.6, 0.83],
    [-1.1, 2.8, 0.64],
    [2.8, 2.6, 0.65],
    [4.95, -2.37, 0.54],
    [0.8, -1.9, 0.8]
  ])
    grasses(x, z, r, 90);

  // A small mirror pool and a freestanding astronomical instrument occupy the east bank.
  ellipse(2.5, -2.35, 2.0, 0.95, m.rim, 0.042);
  ellipse(2.5, -2.35, 1.9, 0.87, m.pool, 0.074);
  for (let i = 0; i < 4; i++) {
    const rip = ring(2.15, 0.109, -2.44, 0.21 + i * 0.17, 0.009, m.pale, true);
    rip.scale.x = 1.36;
    rip.scale.z = 0.68;
  }
  const hoop = ring(3.62, 1.55, -2.32, 1.49, 0.105, m.metal);
  hoop.rotation.y = -0.2;
  const inside = ring(3.62, 1.55, -2.32, 1.35, 0.021, m.inset);
  inside.rotation.y = -0.2;
  mesh(roundedSlab(1.3, 0.85, 0.15, 0.11, 0.035), m.metal, 3.62, 0.09, -2.32);
  if (style === 'moon') {
    // Illuminated low bollards trace the reflecting pool after dark.
    for (const [x, z] of [
      [-3.4, 1.55],
      [-1.4, 0.9],
      [1.2, 0.65],
      [3.15, -0.45]
    ]) {
      batch.add(shape.rod, m.metal, V(x, 0.27, z), V(0.052, 0.5, 0.052));
      batch.add(shape.ball, m.lamp, V(x, 0.54, z), V(0.075, 0.075, 0.075));
    }
    const orbit = ring(3.62, 1.55, -2.32, 1.29, 0.036, m.lamp);
    orbit.rotation.set(0.37, 0.91, 0.22);
    batch.add(shape.ball, m.lamp, V(3.62, 1.55, -2.32), V(0.39, 0.39, 0.39));
    for (let j = 0; j < 96; j++) {
      const x = random() * 12 - 6,
        y = 0.35 + random() * 3,
        z = random() * 6 - 3;
      const sz = 0.011 + random() * 0.018;
      batch.add(shape.ball, m.lamp, V(x, y, z), V(sz, sz, sz));
    }
  }
  if (style === 'blueprint') {
    for (const x of [-6.1, 6.1])
      for (const z of [-3.55, 3.55]) {
        line(V(x, 0.06, z), V(x, 2.8, z), 0.012, m.pale);
        line(V(x - 0.17, 2.8, z), V(x + 0.17, 2.8, z), 0.015, m.pale);
      }
    // Orthogonal plan lines make the structure of the tray legible in this edition.
    for (let x = -6; x <= 6; x += 0.5) line(V(x, 0.017, -3.45), V(x, 0.017, 3.45), 0.006, m.pale);
  }
  const path = new THREE.CatmullRomCurve3(
    stops.map((s) => V(s.x, 0.05, s.z)),
    false,
    'catmullrom',
    0.24
  );
  const length = path.getLength();
  for (let i = 0; i <= Math.floor(length / 0.35); i++) {
    const u = i / Math.floor(length / 0.35),
      pos = path.getPointAt(u),
      tangent = path.getTangentAt(u);
    const ang = Math.atan2(-tangent.z, tangent.x);
    batch.add(shape.box, m.pale, pos, V(0.32, 0.065, 0.58), V(0, ang, 0));
    const edge = pos.clone().add(V(-tangent.z * 0.35, 0.021, tangent.x * 0.35));
    batch.add(shape.box, m.route, edge, V(0.3, 0.048, 0.043), V(0, ang, 0));
  }
  const stopRings = [];
  stops.forEach(({ x, z, year }) => {
    ellipse(x, z, 0.53, 0.53, m.plaque, STOP_Y);
    const highlight = ring(x, 0.121, z, 0.48, 0.034, m.route, true);
    stopRings.push(highlight);
    const tex = canvasTexture(256, 96, (g, w, h) => {
      g.fillStyle = p.plaque;
      g.fillRect(0, 0, w, h);
      g.fillStyle = p.text;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.font = 'bold 68px monospace';
      g.fillText(year, w / 2, h / 2 + 3);
    });
    tex.anisotropy = 8;
    const label = mesh(
      new THREE.PlaneGeometry(1.34, 0.51).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ map: tex, polygonOffset: true, polygonOffsetFactor: -2 }),
      x + 0.08,
      0.09,
      z + 0.88
    );
    label.rotation.y = 0.38;
    label.castShadow = false;
  });
  batch.finish();
  return { group, stopRings };
}

function makeHumanoid() {
  const robot = new THREE.Group();
  const shell = new THREE.MeshStandardMaterial({ color: 0xe9f3fd, metalness: 0.52, roughness: 0.29 });
  const joints = new THREE.MeshStandardMaterial({ color: 0x192a40, metalness: 0.48, roughness: 0.36 });
  const cobalt = new THREE.MeshStandardMaterial({ color: 0x2156b1, metalness: 0.46, roughness: 0.28 });
  const glass = new THREE.MeshStandardMaterial({
    color: 0x071321,
    metalness: 0.25,
    roughness: 0.2,
    envMapIntensity: 0.4
  });
  const light = new THREE.MeshBasicMaterial({ color: 0x91edff });
  const sphere = new THREE.SphereGeometry(1, 24, 16);

  function pivot(parent, x, y, z) {
    const joint = new THREE.Group();
    joint.position.set(x, y, z);
    parent.add(joint);
    return joint;
  }
  function part(parent, geometry, material, x, y, z) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  }
  function oval(parent, material, x, y, z, depth, height, width) {
    const mesh = part(parent, sphere, material, x, y, z);
    mesh.scale.set(depth, height, width);
    return mesh;
  }

  // The local +X axis faces forward. Silver shells frame the darker rotary joints.
  const pelvis = pivot(robot, 0, 1, 0);
  oval(pelvis, joints, 0, 0.025, 0, 0.155, 0.16, 0.22);
  oval(pelvis, shell, -0.025, 0.065, 0, 0.164, 0.095, 0.24);
  const chest = pivot(pelvis, 0, 0.14, 0);
  oval(chest, joints, 0, 0.07, 0, 0.125, 0.16, 0.157);
  const breastplate = new THREE.LatheGeometry(
    [
      [0, 0.09],
      [0.15, 0.1],
      [0.21, 0.16],
      [0.285, 0.32],
      [0.285, 0.39],
      [0.2, 0.46],
      [0.1, 0.49],
      [0, 0.49]
    ].map(([radius, height]) => new THREE.Vector2(radius, height)),
    32
  );
  part(chest, breastplate, shell, 0.008, 0, 0).scale.x = 0.66;
  oval(chest, cobalt, 0.182, 0.34, 0, 0.016, 0.053, 0.135);
  oval(chest, light, 0.198, 0.35, 0, 0.006, 0.009, 0.074);
  oval(chest, joints, 0, 0.51, 0, 0.078, 0.082, 0.092);

  const head = pivot(chest, 0.014, 0.72, 0);
  oval(head, shell, 0, 0, 0, 0.198, 0.201, 0.189);
  function visor(material, halfAngle, latitude, height, clearance) {
    const band = new THREE.SphereGeometry(1, 32, 9, Math.PI - halfAngle, 2 * halfAngle, latitude, height);
    part(head, band, material, 0, 0, 0).scale.set(0.198 + clearance, 0.201 + clearance, 0.189 + clearance);
  }
  visor(glass, 1.47, 1.02, 0.96, 0.006);
  visor(light, 0.91, 1.41, 0.125, 0.009);

  const thigh = 0.46,
    shin = 0.47;
  const limbs = [];
  for (const side of [-1, 1]) {
    oval(head, cobalt, -0.016, -0.012, side * 0.182, 0.067, 0.076, 0.025);
    const shoulder = pivot(chest, -0.006, 0.373, side * 0.322);
    shoulder.rotation.x = -side * 0.14;
    oval(shoulder, joints, 0, 0, 0, 0.097, 0.093, 0.096);
    oval(shoulder, shell, 0, -0.013, side * 0.036, 0.109, 0.118, 0.091);
    oval(shoulder, cobalt, 0, -0.143, 0, 0.067, 0.124, 0.066);
    const elbow = pivot(shoulder, 0, -0.26, 0);
    oval(elbow, joints, 0, 0, 0, 0.059, 0.06, 0.069);
    oval(elbow, shell, 0.008, -0.129, 0, 0.074, 0.125, 0.067);
    oval(elbow, joints, 0.014, -0.255, 0, 0.045, 0.049, 0.047);
    oval(elbow, shell, 0.018, -0.316, 0, 0.058, 0.079, 0.047);
    oval(elbow, joints, 0.063, -0.317, -side * 0.027, 0.027, 0.052, 0.024);

    const hip = pivot(pelvis, 0, 0, side * 0.154);
    oval(hip, joints, 0, 0, 0, 0.11, 0.11, 0.105);
    oval(hip, shell, 0, -0.214, 0, 0.117, 0.212, 0.103);
    const knee = pivot(hip, 0, -thigh, 0);
    oval(knee, joints, 0, 0, 0, 0.087, 0.084, 0.099);
    oval(knee, cobalt, 0.059, 0, 0, 0.055, 0.075, 0.087);
    oval(knee, shell, -0.004, -0.223, 0, 0.084, 0.207, 0.084);
    const ankle = pivot(knee, 0, -shin, 0);
    oval(ankle, joints, 0, 0, 0, 0.063, 0.059, 0.068);
    part(ankle, roundedSlab(0.276, 0.153, 0.028, 0.052, 0.008), joints, 0.055, -0.094, 0);
    oval(ankle, shell, 0.052, -0.048, 0, 0.137, 0.054, 0.077);
    limbs.push({ side, shoulder, elbow, hip, knee, ankle });
  }

  robot.scale.setScalar(1.25);
  // Each foot stays level and planted through the support half of its stride.
  // Solve the two leg angles from the desired ankle position during the swing.
  const reach = 0.32;
  const lerp = THREE.MathUtils.lerp;
  function pose(distance, strideWeight) {
    const cycle = distance / (4 * reach * robot.scale.x);
    const wave = Math.sin(TAU * cycle);
    pelvis.position.y = lerp(1.01, 0.968 + 0.022 * wave * wave, strideWeight);
    chest.rotation.y = lerp(0.07, 0.105 * wave, strideWeight);
    chest.rotation.x = -0.047 * wave * strideWeight;
    head.rotation.y = -0.65 * chest.rotation.y;
    for (const { side, shoulder, elbow, hip, knee, ankle } of limbs) {
      const t = (cycle + (side === 1 ? 0 : 0.5)) % 1;
      const swing = Math.max(0, 2 * t - 1);
      const strideX = t < 0.5 ? reach * (1 - 4 * t) : -reach * Math.cos(Math.PI * swing);
      const footX = lerp(side * 0.058, strideX, strideWeight);
      const lift = 0.146 * Math.sin(Math.PI * swing) ** 2 * strideWeight;
      const drop = pelvis.position.y - 0.102 - lift;
      const span = Math.hypot(footX, drop);
      hip.rotation.z =
        Math.atan2(footX, drop) + Math.acos((thigh * thigh + span * span - shin * shin) / (2 * thigh * span));
      knee.rotation.z = -Math.acos((span * span - thigh * thigh - shin * shin) / (2 * thigh * shin));
      ankle.rotation.z = -hip.rotation.z - knee.rotation.z;
      shoulder.rotation.z = lerp(-0.06 - side * 0.075, -0.4 * Math.cos(TAU * t), strideWeight);
      elbow.rotation.z = lerp(0.24, 0.29 + 0.16 * Math.sin(TAU * t), strideWeight);
    }
  }
  pose(0, 0);
  return { robot, pose, head };
}

function disposeTree(group) {
  const geometries = new Set(),
    materials = new Set(),
    textures = new Set();
  group.traverse((o) => {
    if (o.geometry) geometries.add(o.geometry);
    if (o.material) materials.add(o.material);
    if (o.isInstancedMesh) o.dispose();
  });
  for (const m of materials) {
    if (m.map) textures.add(m.map);
    m.dispose();
  }
  for (const t of textures) t.dispose();
  for (const g of geometries) g.dispose();
  group.removeFromParent();
}

export function mountGarden(canvas, stops, style, initialIndex, onArrive, onThought) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.7));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = style === 'moon' ? 0.85 : 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const env = studio(renderer);
  scene.environment = env.texture;
  const camera = new THREE.OrthographicCamera(-8, 8, 5, -5, 0.1, 100);
  const hemi = new THREE.HemisphereLight(0xe4f4ff, 0x60738d, style === 'moon' ? 0.95 : 1.18);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(looks[style].light, 2.3);
  sun.position.set(-5, 13, 7);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -10, right: 10, top: 9, bottom: -9, near: 1, far: 35 });
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.normalBias = 0.027;
  sun.shadow.bias = -0.0005;
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0xb1d5ff, 0.92);
  rim.position.set(3, 7, -6);
  scene.add(rim);
  let terrain = makeTerrain(scene, style, stops);
  const { robot, pose, head } = makeHumanoid();
  const headPoint = new THREE.Vector3();
  scene.add(robot);
  robot.rotation.y = -0.85;
  robot.position.set(stops[initialIndex].x, 0.16, stops[initialIndex].z);
  const shadowTex = canvasTexture(96, 96, (g, w, h) => {
    const r = g.createRadialGradient(w / 2, h / 2, 1, w / 2, h / 2, w / 2);
    r.addColorStop(0, 'rgba(16,34,54,.60)');
    r.addColorStop(0.55, 'rgba(27,49,72,.26)');
    r.addColorStop(1, 'rgba(29,55,80,0)');
    g.fillStyle = r;
    g.fillRect(0, 0, w, h);
  });
  const contact = new THREE.Mesh(
    new THREE.PlaneGeometry(1.35, 1.45).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false })
  );
  scene.add(contact);
  const keys = new Set(),
    queue = [];
  const ray = new THREE.Raycaster(),
    pointer = new THREE.Vector2(),
    floor = new THREE.Plane(UP, 0);
  const movement = new THREE.Vector3(),
    target = new THREE.Vector3();
  const forward = new THREE.Vector3(),
    right = new THREE.Vector3();
  let selected = initialIndex,
    scripted = false,
    frame = 0,
    last = 0,
    distanceWalked = 0,
    strideWeight = 0,
    active = true;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  function draw() {
    const nearby = stops.findIndex((s) => Math.hypot(s.x - robot.position.x, s.z - robot.position.z) < 0.72);
    if (!scripted && nearby >= 0 && nearby !== selected) {
      selected = nearby;
      onArrive(nearby);
    }
    contact.position.set(robot.position.x, 0.139, robot.position.z);
    contact.rotation.y = robot.rotation.y;
    terrain.stopRings.forEach((ring, i) => ring.scale.setScalar(i === selected ? 1.14 : 1));
    renderer.render(scene, camera);
    // Use the actual head pose and camera even while passing intermediate stations.
    headPoint.set(0, 0.21, 0).applyMatrix4(head.matrixWorld).project(camera);
    onThought(nearby, (headPoint.x + 1) / 2, (1 - headPoint.y) / 2);
  }
  function resize() {
    const { width: w, height: h } = canvas.getBoundingClientRect();
    if (!w || !h) return;
    const aspect = w / h;
    const height = Math.max(style === 'blueprint' ? 11.35 : 9.75, 16.65 / aspect);
    camera.left = (-height * aspect) / 2;
    camera.right = -camera.left;
    camera.top = height / 2;
    camera.bottom = -height / 2;
    const focus = V(0, style === 'blueprint' ? 0.38 : 0.96, 0);
    const view = style === 'blueprint' ? V(3, 22, 12) : style === 'moon' ? V(8, 9, 18) : V(8.2, 12.8, 19.4);
    camera.position.copy(focus).add(view);
    camera.lookAt(focus);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();
    right.crossVectors(forward, UP).normalize();
    renderer.setSize(w, h, false);
    draw();
  }
  function highlight(i) {
    selected = i;
    draw();
  }
  function moveTo(index, instant = false) {
    keys.clear();
    queue.length = 0;
    scripted = true;
    const start = robot.position.clone(),
      end = stops[index];
    if (instant || reduced.matches) {
      robot.position.set(end.x, 0.16, end.z);
      strideWeight = 0;
      pose(0, 0);
      highlight(index);
      return;
    }
    // Visit intermediate stations in order so long jumps follow the ground timeline.
    let nearest = 0;
    stops.forEach((s, i) => {
      if (
        Math.hypot(s.x - start.x, s.z - start.z) <
        Math.hypot(stops[nearest].x - start.x, stops[nearest].z - start.z)
      )
        nearest = i;
    });
    for (let i = nearest; i !== index; i += Math.sign(index - nearest))
      queue.push(V(stops[i].x, 0.16, stops[i].z));
    queue.push(V(end.x, 0.16, end.z));
    selected = index;
    wake();
  }
  function tick(now) {
    frame = 0;
    if (!active || document.hidden) return;
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    movement.set(0, 0, 0);
    if (keys.size) {
      if (keys.has('ArrowUp') || keys.has('KeyW')) movement.add(forward);
      if (keys.has('ArrowDown') || keys.has('KeyS')) movement.sub(forward);
      if (keys.has('ArrowRight') || keys.has('KeyD')) movement.add(right);
      if (keys.has('ArrowLeft') || keys.has('KeyA')) movement.sub(right);
    } else if (queue.length) {
      movement.subVectors(queue[0], robot.position);
      if (movement.length() < 0.06) {
        robot.position.copy(queue.shift());
        movement.set(0, 0, 0);
      }
    }
    let walking = movement.lengthSq() > 0.00001;
    if (walking) {
      const step = keys.size ? dt * 2.35 : Math.min(movement.length(), dt * (scripted ? 2.8 : 2.5));
      const lastX = robot.position.x,
        lastZ = robot.position.z;
      movement.normalize();
      robot.position.addScaledVector(movement, step);
      robot.position.x = THREE.MathUtils.clamp(robot.position.x, -5.94, 5.94);
      robot.position.z = THREE.MathUtils.clamp(robot.position.z, -3.15, 3.15);
      const angle = Math.atan2(-movement.z, movement.x);
      const turn = Math.atan2(Math.sin(angle - robot.rotation.y), Math.cos(angle - robot.rotation.y));
      robot.rotation.y += turn * Math.min(1, dt * 13);
      const travel = Math.hypot(robot.position.x - lastX, robot.position.z - lastZ);
      distanceWalked += travel;
      walking = travel > 0.00001;
    }
    strideWeight = reduced.matches ? 0 : THREE.MathUtils.clamp(strideWeight + (walking ? 1 : -1) * dt * 7, 0, 1);
    pose(distanceWalked, strideWeight);
    draw();
    if (queue.length || keys.size || strideWeight > 0) frame = requestAnimationFrame(tick);
  }
  function wake() {
    if (!frame && active && !document.hidden) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
  }
  const controlKeys = new Set(['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'KeyW', 'KeyA', 'KeyS', 'KeyD']);
  canvas.addEventListener('keydown', (e) => {
    if (!controlKeys.has(e.code) || e.altKey || e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    scripted = false;
    queue.length = 0;
    keys.add(e.code);
    wake();
  });
  canvas.addEventListener('keyup', (e) => {
    if (controlKeys.has(e.code)) {
      keys.delete(e.code);
      wake();
    }
  });
  canvas.addEventListener('blur', () => {
    keys.clear();
    wake();
  });
  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    pointer.set(((e.clientX - rect.left) / rect.width) * 2 - 1, (-(e.clientY - rect.top) / rect.height) * 2 + 1);
    ray.setFromCamera(pointer, camera);
    if (!ray.ray.intersectPlane(floor, target) || Math.abs(target.x) > 6.25 || Math.abs(target.z) > 3.65) return;
    canvas.focus({ preventScroll: true });
    const i = stops.findIndex(
      (s) =>
        Math.hypot(target.x - s.x, target.z - s.z) < 0.7 ||
        Math.hypot(target.x - s.x - 0.08, target.z - s.z - 0.83) < 0.57
    );
    if (i >= 0) {
      onArrive(i);
      moveTo(i);
      return;
    }
    keys.clear();
    queue.length = 0;
    scripted = false;
    target.set(THREE.MathUtils.clamp(target.x, -5.94, 5.94), 0.16, THREE.MathUtils.clamp(target.z, -3.15, 3.15));
    if (reduced.matches) robot.position.copy(target);
    else queue.push(target.clone());
    wake();
  });
  function setStyle(next) {
    style = next;
    disposeTree(terrain.group);
    terrain = makeTerrain(scene, style, stops);
    sun.color.set(looks[style].light);
    hemi.intensity = style === 'moon' ? 0.95 : 1.18;
    renderer.toneMappingExposure = style === 'moon' ? 0.85 : 1.0;
    renderer.shadowMap.needsUpdate = true;
    resize();
  }
  function visibility() {
    if (document.hidden) {
      keys.clear();
      cancelAnimationFrame(frame);
      frame = 0;
    } else wake();
  }
  document.addEventListener('visibilitychange', visibility);
  new ResizeObserver(resize).observe(canvas.parentElement);
  if ('IntersectionObserver' in window)
    new IntersectionObserver((entries) => {
      active = entries[0].isIntersecting;
      if (active) wake();
      else {
        keys.clear();
        cancelAnimationFrame(frame);
        frame = 0;
      }
    }).observe(canvas);
  renderer.shadowMap.needsUpdate = true;
  resize();
  return { moveTo, setStyle };
}
