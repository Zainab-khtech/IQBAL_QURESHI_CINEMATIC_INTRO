// Mutable animation state read every frame by 3D components (avoids React re-renders).
export const p = {
  env: 0, a: 0, b: 0, c: 0, part: 0, logo: 0, rings: 0, icons: 0, cam: 0,
  idle: false, reduced: false,
}

export function resetState() {
  Object.assign(p, { env: 0, a: 0, b: 0, c: 0, part: 0, logo: 0, rings: 0, icons: 0, cam: 0, idle: false })
}
