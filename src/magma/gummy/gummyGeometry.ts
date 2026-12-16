import { BufferGeometry, Float32BufferAttribute } from 'three'

/**
 * The bear is one implicit surface: smooth unions of ellipsoids and capsules, meshed with surface nets.
 * Units: feet rest on y = 0, the ears reach about y = 2.6.
 */

const smin = (a: number, b: number, k: number) => {
  const h = Math.max(k - Math.abs(a - b), 0) / k
  return Math.min(a, b) - h * h * k * 0.25
}
const smax = (a: number, b: number, k: number) => -smin(-a, -b, k)

const ellipsoid = (x: number, y: number, z: number, cx: number, cy: number, cz: number, rx: number, ry: number, rz: number) => {
  const px = (x - cx) / rx
  const py = (y - cy) / ry
  const pz = (z - cz) / rz
  const k0 = Math.hypot(px, py, pz)
  const k1 = Math.hypot(px / rx, py / ry, pz / rz)
  // Iq's bound-corrected ellipsoid distance: stays well behaved under smooth unions.
  return k1 > 1e-6 ? (k0 * (k0 - 1)) / k1 : -Math.min(rx, ry, rz)
}
const capsule = (x: number, y: number, z: number, ax: number, ay: number, az: number, bx: number, by: number, bz: number, r: number) => {
  const pax = x - ax, pay = y - ay, paz = z - az
  const bax = bx - ax, bay = by - ay, baz = bz - az
  const h = Math.min(1, Math.max(0, (pax * bax + pay * bay + paz * baz) / (bax * bax + bay * bay + baz * baz)))
  return Math.hypot(pax - bax * h, pay - bay * h, paz - baz * h) - r
}
const sphere = (x: number, y: number, z: number, cx: number, cy: number, cz: number, r: number) => Math.hypot(x - cx, y - cy, z - cz) - r

export function bearSdf(x: number, y: number, z: number) {
  const ax = Math.abs(x) // the bear is symmetric: model one side
  const s = x < 0 ? -1 : 1

  let d = ellipsoid(x, y, z, 0, 0.98, 0, 0.74, 0.82, 0.62) // belly
  d = smin(d, ellipsoid(x, y, z, 0, 1.98, 0.04, 0.7, 0.58, 0.6), 0.36) // head
  d = smin(d, ellipsoid(x, y, z, 0, 1.82, 0.56, 0.32, 0.24, 0.3), 0.12) // snout
  d = smin(d, sphere(ax, y, z, 0.5, 2.44, -0.04, 0.23), 0.14) // ears
  d = smin(d, capsule(ax, y, z, 0.6, 1.28, 0.1, 0.82, 1.06, 0.26, 0.19), 0.2) // arms
  d = smin(d, capsule(ax, y, z, 0.34, 0.5, 0.04, 0.42, 0.28, 0.26, 0.28), 0.22) // legs
  void s

  d = smin(d, sphere(x, y, z, 0, 1.94, 0.84, 0.1), 0.06) // nose
  // Moulded details are pressed in: eyes, mouth, inner ears.
  d = smax(d, -sphere(ax, y, z, 0.26, 2.14, 0.52, 0.085), 0.05)
  d = smax(d, -capsule(x, y, z, -0.12, 1.7, 0.84, 0.12, 1.7, 0.84, 0.022), 0.03)
  d = smax(d, -capsule(x, y, z, 0, 1.78, 0.86, 0, 1.7, 0.86, 0.018), 0.03)
  d = smax(d, -sphere(ax, y, z, 0.5, 2.44, 0.16, 0.1), 0.05)
  return d
}

/** Surface nets over a regular grid. Normals come from the field gradient, so shading stays smooth. */
export function buildBearGeometry(cell = 0.03): BufferGeometry {
  const min = [-1.2, -0.08, -0.9]
  const max = [1.2, 2.8, 1.0]
  const n = min.map((lo, i) => Math.ceil((max[i] - lo) / cell) + 1) as [number, number, number]
  const [nx, ny, nz] = n
  const field = new Float32Array(nx * ny * nz)
  const at = (i: number, j: number, k: number) => i + nx * (j + ny * k)
  for (let k = 0; k < nz; k++)
    for (let j = 0; j < ny; j++)
      for (let i = 0; i < nx; i++) field[at(i, j, k)] = bearSdf(min[0] + i * cell, min[1] + j * cell, min[2] + k * cell)

  const cellIndex = new Int32Array((nx - 1) * (ny - 1) * (nz - 1)).fill(-1)
  const cid = (i: number, j: number, k: number) => i + (nx - 1) * (j + (ny - 1) * k)
  const positions: number[] = []
  const corner = [[0, 0, 0], [1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]]
  const edges = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]]

  for (let k = 0; k < nz - 1; k++)
    for (let j = 0; j < ny - 1; j++)
      for (let i = 0; i < nx - 1; i++) {
        const v = corner.map(([a, b, c]) => field[at(i + a, j + b, k + c)])
        let inside = 0
        for (const x of v) if (x < 0) inside++
        if (inside === 0 || inside === 8) continue
        let sx = 0, sy = 0, sz = 0, count = 0
        for (const [e0, e1] of edges) {
          if (v[e0] < 0 === v[e1] < 0) continue
          const t = v[e0] / (v[e0] - v[e1])
          sx += corner[e0][0] + (corner[e1][0] - corner[e0][0]) * t
          sy += corner[e0][1] + (corner[e1][1] - corner[e0][1]) * t
          sz += corner[e0][2] + (corner[e1][2] - corner[e0][2]) * t
          count++
        }
        cellIndex[cid(i, j, k)] = positions.length / 3
        positions.push(min[0] + (i + sx / count) * cell, min[1] + (j + sy / count) * cell, min[2] + (k + sz / count) * cell)
      }

  const indices: number[] = []
  const quad = (a: number, b: number, c: number, d: number, flip: boolean) => {
    if (a < 0 || b < 0 || c < 0 || d < 0) return
    if (flip) indices.push(a, b, c, a, c, d)
    else indices.push(a, c, b, a, d, c)
  }
  for (let k = 1; k < nz - 1; k++)
    for (let j = 1; j < ny - 1; j++)
      for (let i = 1; i < nx - 1; i++) {
        const here = field[at(i, j, k)] < 0
        if (here !== field[at(i + 1, j, k)] < 0) quad(cellIndex[cid(i, j - 1, k - 1)], cellIndex[cid(i, j, k - 1)], cellIndex[cid(i, j, k)], cellIndex[cid(i, j - 1, k)], here)
        if (here !== field[at(i, j + 1, k)] < 0) quad(cellIndex[cid(i - 1, j, k - 1)], cellIndex[cid(i - 1, j, k)], cellIndex[cid(i, j, k)], cellIndex[cid(i, j, k - 1)], here)
        if (here !== field[at(i, j, k + 1)] < 0) quad(cellIndex[cid(i - 1, j - 1, k)], cellIndex[cid(i, j - 1, k)], cellIndex[cid(i, j, k)], cellIndex[cid(i - 1, j, k)], here)
      }

  const normals = new Float32Array(positions.length)
  const e = cell * 0.6
  for (let p = 0; p < positions.length; p += 3) {
    const x = positions[p], y = positions[p + 1], z = positions[p + 2]
    const gx = bearSdf(x + e, y, z) - bearSdf(x - e, y, z)
    const gy = bearSdf(x, y + e, z) - bearSdf(x, y - e, z)
    const gz = bearSdf(x, y, z + e) - bearSdf(x, y, z - e)
    const l = Math.hypot(gx, gy, gz) || 1
    normals[p] = gx / l
    normals[p + 1] = gy / l
    normals[p + 2] = gz / l
  }

  // Face features read as deeper, denser jelly: a soft darkening around eyes, nose and mouth.
  const colors = new Float32Array(positions.length)
  const falloff = (d: number, r: number) => Math.max(0, 1 - d / r) ** 1.5
  for (let p = 0; p < positions.length; p += 3) {
    const x = positions[p], y = positions[p + 1], z = positions[p + 2]
    const ax = Math.abs(x)
    let dark = 0
    dark = Math.max(dark, falloff(Math.hypot(ax - 0.26, y - 2.14, z - 0.52), 0.12) * 0.92) // eyes
    dark = Math.max(dark, falloff(Math.hypot(x, y - 1.94, z - 0.84), 0.16) * 0.9) // nose
    dark = Math.max(dark, falloff(Math.hypot(Math.max(ax - 0.12, 0), y - 1.7, z - 0.84), 0.06) * 0.85) // mouth
    const m = 1 - dark
    colors[p] = colors[p + 1] = colors[p + 2] = m
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('color', new Float32BufferAttribute(colors, 3))
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setAttribute('normal', new Float32BufferAttribute(normals, 3))
  geometry.setIndex(indices)
  geometry.computeBoundingSphere()
  return geometry
}
