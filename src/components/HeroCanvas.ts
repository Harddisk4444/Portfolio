/**
 * Lightweight 2D-projected 3D geometric lattice centerpiece for the Hero stage.
 * Zero external deps, pauses offscreen, honors prefers-reduced-motion.
 */

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const PHI = (1 + Math.sqrt(5)) / 2;

const BASE_VERTS: Vec3[] = [
  { x: -1, y: PHI, z: 0 },
  { x: 1, y: PHI, z: 0 },
  { x: -1, y: -PHI, z: 0 },
  { x: 1, y: -PHI, z: 0 },
  { x: 0, y: -1, z: PHI },
  { x: 0, y: 1, z: PHI },
  { x: 0, y: -1, z: -PHI },
  { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1 },
  { x: PHI, y: 0, z: 1 },
  { x: -PHI, y: 0, z: -1 },
  { x: -PHI, y: 0, z: 1 }
].map(v => {
  const len = Math.hypot(v.x, v.y, v.z);
  return { x: v.x / len, y: v.y / len, z: v.z / len };
});

const EDGES: [number, number][] = [];
for (let i = 0; i < BASE_VERTS.length; i++) {
  for (let j = i + 1; j < BASE_VERTS.length; j++) {
    const a = BASE_VERTS[i];
    const b = BASE_VERTS[j];
    const d = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
    if (d < 1.15) EDGES.push([i, j]);
  }
}

const INNER_VERTS: Vec3[] = [
  { x: 0.56, y: 0, z: 0 },
  { x: -0.56, y: 0, z: 0 },
  { x: 0, y: 0.56, z: 0 },
  { x: 0, y: -0.56, z: 0 },
  { x: 0, y: 0, z: 0.56 },
  { x: 0, y: 0, z: -0.56 }
];

const INNER_EDGES: [number, number][] = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [4, 3], [3, 5], [5, 2]
];

export class HeroCanvasController {
  private canvas: HTMLCanvasElement | null = null;
  private ctx: CanvasRenderingContext2D | null = null;
  private raf = 0;
  private visible = true;
  private observer: IntersectionObserver | null = null;
  private resizeObs: ResizeObserver | null = null;
  private width = 0;
  private height = 0;
  private targetRx = 0.28;
  private targetRy = 0.4;
  private curRx = 0.28;
  private curRy = 0.4;
  private pointerX = 0;
  private pointerY = 0;
  private lastTime = 0;
  private angle = 0;
  private reducedMotion = false;

  public mount(canvas: HTMLCanvasElement | null): void {
    this.unmount();
    if (!canvas) return;
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    if (!this.ctx) return;

    this.reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.resize();

    if ('ResizeObserver' in window) {
      this.resizeObs = new ResizeObserver(() => this.resize());
      this.resizeObs.observe(canvas);
    }

    if ('IntersectionObserver' in window) {
      this.observer = new IntersectionObserver(
        entries => {
          this.visible = entries[0]?.isIntersecting ?? true;
          if (this.visible && !this.reducedMotion && !this.raf) {
            this.lastTime = performance.now();
            this.raf = requestAnimationFrame(this.loop);
          }
        },
        { threshold: 0.05 }
      );
      this.observer.observe(canvas);
    }

    window.addEventListener('pointermove', this.onPointerMove, { passive: true });
    this.draw(0);

    if (!this.reducedMotion) {
      const startLoop = () => {
        if (!this.canvas || !this.visible || this.raf) return;
        this.lastTime = performance.now();
        this.raf = requestAnimationFrame(this.loop);
      };
      if (typeof window.requestIdleCallback === 'function') {
        window.requestIdleCallback(startLoop, { timeout: 600 });
      } else {
        globalThis.setTimeout(startLoop, 250);
      }
    }
  }

  public unmount(): void {
    if (this.raf) {
      cancelAnimationFrame(this.raf);
      this.raf = 0;
    }
    this.observer?.disconnect();
    this.observer = null;
    this.resizeObs?.disconnect();
    this.resizeObs = null;
    window.removeEventListener('pointermove', this.onPointerMove);
    this.canvas = null;
    this.ctx = null;
  }

  private onPointerMove = (e: PointerEvent): void => {
    const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
    const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    this.pointerX = nx;
    this.pointerY = ny;
  };

  private resize(): void {
    if (!this.canvas || !this.ctx) return;
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    this.width = Math.max(rect.width, 280);
    this.height = Math.max(rect.height, 280);
    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (this.reducedMotion) this.draw(0);
  }

  private loop = (now: number): void => {
    if (!this.visible || !this.canvas) {
      this.raf = 0;
      return;
    }
    const dt = Math.min((now - this.lastTime) / 1000, 0.05);
    this.lastTime = now;
    this.angle += dt * 0.24;
    this.targetRx = 0.25 + this.pointerY * 0.32;
    this.targetRy = this.angle + this.pointerX * 0.45;
    this.curRx += (this.targetRx - this.curRx) * 0.06;
    this.curRy += (this.targetRy - this.curRy) * 0.06;
    this.draw(now * 0.001);
    this.raf = requestAnimationFrame(this.loop);
  };

  private rotate(v: Vec3, rx: number, ry: number): Vec3 {
    const cosY = Math.cos(ry);
    const sinY = Math.sin(ry);
    const x1 = v.x * cosY - v.z * sinY;
    const z1 = v.x * sinY + v.z * cosY;

    const cosX = Math.cos(rx);
    const sinX = Math.sin(rx);
    const y2 = v.y * cosX - z1 * sinX;
    const z2 = v.y * sinX + z1 * cosX;

    return { x: x1, y: y2, z: z2 };
  }

  private draw(t: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const w = this.width;
    const h = this.height;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const radius = Math.min(w, h) * 0.34;
    const fov = 3.6;

    ctx.clearRect(0, 0, w, h);

    // Soft atmospheric cobalt halo
    const halo = ctx.createRadialGradient(cx, cy, radius * 0.1, cx, cy, radius * 1.45);
    halo.addColorStop(0, 'rgba(37, 99, 235, 0.11)');
    halo.addColorStop(0.5, 'rgba(79, 70, 229, 0.05)');
    halo.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, w, h);

    // Subtle precision orbital rings
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(-0.28 + this.pointerX * 0.08);
    ctx.strokeStyle = 'rgba(37, 99, 235, 0.13)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(0, 0, radius * 1.24, radius * 0.42, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.rotate(0.62);
    ctx.strokeStyle = 'rgba(79, 70, 229, 0.1)';
    ctx.beginPath();
    ctx.ellipse(0, 0, radius * 1.12, radius * 0.34, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // Project outer icosahedron lattice
    const projected = BASE_VERTS.map(v => {
      const r = this.rotate(v, this.curRx, this.curRy);
      const scale = fov / (fov - r.z);
      return {
        x: cx + r.x * radius * scale,
        y: cy + r.y * radius * scale,
        z: r.z,
        scale
      };
    });

    for (const [i, j] of EDGES) {
      const a = projected[i];
      const b = projected[j];
      const depth = (a.z + b.z) * 0.5;
      const alpha = Math.max(0.08, Math.min(0.46, 0.24 + depth * 0.2));
      ctx.strokeStyle = `rgba(37, 99, 235, ${alpha.toFixed(3)})`;
      ctx.lineWidth = depth > 0.2 ? 1.35 : 0.9;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    // Inner counter-rotating octahedron core
    const innerProj = INNER_VERTS.map(v => {
      const r = this.rotate(v, -this.curRx * 1.1, -this.curRy * 1.35 + 0.5);
      const scale = fov / (fov - r.z);
      return {
        x: cx + r.x * radius * scale,
        y: cy + r.y * radius * scale,
        z: r.z
      };
    });

    for (const [i, j] of INNER_EDGES) {
      const a = innerProj[i];
      const b = innerProj[j];
      const depth = (a.z + b.z) * 0.5;
      const alpha = Math.max(0.12, Math.min(0.55, 0.32 + depth * 0.22));
      ctx.strokeStyle = `rgba(79, 70, 229, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }

    // Crisp node dots with depth-based radius
    for (let i = 0; i < projected.length; i++) {
      const p = projected[i];
      const pulse = 1 + Math.sin(t * 2.1 + i * 0.7) * 0.14;
      const r = Math.max(1.8, (2.4 + p.z * 1.4) * pulse);
      const alpha = Math.max(0.22, Math.min(0.95, 0.55 + p.z * 0.38));
      ctx.fillStyle = i % 3 === 0 ? `rgba(79, 70, 229, ${alpha.toFixed(3)})` : `rgba(37, 99, 235, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
