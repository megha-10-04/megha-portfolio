interface Point {
  x: number;
  y: number;
}

interface TrailPoint extends Point {
  vx: number;
  vy: number;
}

interface EmberParticle extends Point {
  vx: number;
  vy: number;
  radius: number;
  bornAt: number;
  lifetime: number;
  hue: number;
}

export interface CursorPosition {
  x: number;
  y: number;
  visible: boolean;
}

const TRAIL_LENGTH = 17;
const MAX_EMBERS = 12;
const EMBER_LIFETIME = 560;
const TRAIL_STRANDS = [
  { spread: -7, phase: 0.2, width: 0.8, blur: 5, head: "rgba(37, 99, 235, 0.42)", mid: "rgba(37, 99, 235, 0.2)" },
  { spread: -3.5, phase: 1.1, width: 0.95, blur: 6, head: "rgba(14, 165, 233, 0.62)", mid: "rgba(56, 189, 248, 0.3)" },
  { spread: 0, phase: 2.3, width: 1.3, blur: 7, head: "rgba(186, 230, 253, 0.82)", mid: "rgba(56, 189, 248, 0.4)" },
  { spread: 3.5, phase: 3.6, width: 0.95, blur: 6, head: "rgba(56, 189, 248, 0.58)", mid: "rgba(14, 165, 233, 0.28)" },
  { spread: 7, phase: 4.7, width: 0.8, blur: 5, head: "rgba(37, 99, 235, 0.4)", mid: "rgba(14, 165, 233, 0.18)" },
];

export class EmberCursor {
  private target: Point = { x: 0, y: 0 };
  private head: Point = { x: 0, y: 0 };
  private trail: TrailPoint[] = [];
  private strandPaths = TRAIL_STRANDS.map(() =>
    Array.from({ length: TRAIL_LENGTH + 1 }, () => ({ x: 0, y: 0 })),
  );
  private embers: EmberParticle[] = [];
  private active = false;
  private initialized = false;
  private trailOpacity = 0;
  private lastSpawnAt = 0;
  private lastSpawnPoint: Point = { x: 0, y: 0 };

  setPointer(x: number, y: number) {
    this.target = { x, y };
    this.active = true;

    if (!this.initialized) {
      this.head = { x, y };
      this.trail = Array.from({ length: TRAIL_LENGTH }, () => ({ x, y, vx: 0, vy: 0 }));
      this.lastSpawnPoint = { x, y };
      this.initialized = true;
    }
  }

  leave() {
    this.active = false;
  }

  reset() {
    this.active = false;
    this.initialized = false;
    this.trailOpacity = 0;
    this.trail = [];
    this.embers = [];
  }

  getCursorPosition(): CursorPosition {
    return { ...this.target, visible: this.active };
  }

  draw(ctx: CanvasRenderingContext2D, now: number, deltaSeconds: number) {
    if (!this.initialized) return;

    const dt = Math.min(deltaSeconds * 60, 3);
    if (this.active) {
      this.trailOpacity += (1 - this.trailOpacity) * 0.18;
      this.head.x += (this.target.x - this.head.x) * 0.28;
      this.head.y += (this.target.y - this.head.y) * 0.28;

      for (let i = 0; i < this.trail.length; i++) {
        const point = this.trail[i];
        const leader = i === 0 ? this.head : this.trail[i - 1];
        const spring = 0.24 - i * 0.009;
        point.vx = (point.vx + (leader.x - point.x) * spring * dt) * 0.78;
        point.vy = (point.vy + (leader.y - point.y) * spring * dt) * 0.78;
        point.x += point.vx * dt;
        point.y += point.vy * dt;
      }

      const travel = Math.hypot(
        this.head.x - this.lastSpawnPoint.x,
        this.head.y - this.lastSpawnPoint.y,
      );
      if (travel > 14 && now - this.lastSpawnAt > 24) {
        this.spawnEmber(now);
        this.lastSpawnPoint = { ...this.head };
        this.lastSpawnAt = now;
      }
    } else {
      this.trailOpacity *= Math.pow(0.86, dt);
      if (this.trailOpacity < 0.008 && this.embers.length === 0) {
        this.initialized = false;
        this.trail = [];
        return;
      }
    }

    this.drawTrail(ctx, now);
    this.drawEmbers(ctx, now, dt);
  }

  private spawnEmber(now: number) {
    if (this.embers.length >= MAX_EMBERS) this.embers.shift();

    const angle = Math.random() * Math.PI * 2;
    const speed = 0.08 + Math.random() * 0.34;
    this.embers.push({
      x: this.head.x + (Math.random() - 0.5) * 8,
      y: this.head.y + (Math.random() - 0.5) * 8,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.16,
      radius: 1.4 + Math.random() * 1.8,
      bornAt: now,
      lifetime: EMBER_LIFETIME * (0.65 + Math.random() * 0.55),
      hue: Math.random() < 0.7 ? 199 : 215,
    });
  }

  private drawTrail(ctx: CanvasRenderingContext2D, now = performance.now()) {
    const points = [this.head, ...this.trail];
    if (points.length < 3) return;

    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.globalAlpha = this.trailOpacity;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (const [strandIndex, strand] of TRAIL_STRANDS.entries()) {
      const path = this.strandPaths[strandIndex];
      for (let index = 0; index < points.length; index++) {
        const point = points[index];
        const previous = points[Math.max(0, index - 1)];
        const next = points[Math.min(points.length - 1, index + 1)];
        const tangentX = next.x - previous.x;
        const tangentY = next.y - previous.y;
        const length = Math.hypot(tangentX, tangentY) || 1;
        const normalX = -tangentY / length;
        const normalY = tangentX / length;
        const tail = 1 - index / (points.length - 1);
        const orbitalRipple = Math.sin(index * 0.58 - now * 0.004 + strand.phase) * 2.2 * tail;
        const offset = strand.spread * tail + orbitalRipple;
        path[index].x = point.x + normalX * offset;
        path[index].y = point.y + normalY * offset;
      }

      const gradient = ctx.createLinearGradient(path[0].x, path[0].y, path[path.length - 1].x, path[path.length - 1].y);
      gradient.addColorStop(0, strand.head);
      gradient.addColorStop(0.42, strand.mid);
      gradient.addColorStop(1, "rgba(37, 99, 235, 0)");

      ctx.beginPath();
      ctx.moveTo(path[0].x, path[0].y);
      for (let i = 1; i < path.length - 1; i++) {
        const current = path[i];
        const next = path[i + 1];
        ctx.quadraticCurveTo(
          current.x,
          current.y,
          (current.x + next.x) * 0.5,
          (current.y + next.y) * 0.5,
        );
      }
      ctx.strokeStyle = gradient;
      ctx.lineWidth = strand.width;
      ctx.shadowColor = strand.mid;
      ctx.shadowBlur = strand.blur;
      ctx.stroke();
    }

    ctx.restore();
  }

  private drawEmbers(ctx: CanvasRenderingContext2D, now: number, dt: number) {
    const survivors: EmberParticle[] = [];
    ctx.save();
    ctx.globalCompositeOperation = "screen";

    for (const ember of this.embers) {
      const age = now - ember.bornAt;
      const progress = age / ember.lifetime;
      if (progress >= 1) continue;

      ember.x += ember.vx * dt;
      ember.y += ember.vy * dt;
      ember.vx *= 0.985;
      ember.vy = ember.vy * 0.985 - 0.004 * dt;

      const alpha = (1 - progress) * 0.24;
      const radius = ember.radius * (0.8 + progress * 0.7);
      const gradient = ctx.createRadialGradient(ember.x, ember.y, 0, ember.x, ember.y, radius);
      gradient.addColorStop(0, `hsla(${ember.hue}, 100%, 82%, ${alpha})`);
      gradient.addColorStop(0.42, `hsla(${ember.hue}, 90%, 54%, ${alpha * 0.55})`);
      gradient.addColorStop(1, `hsla(${ember.hue - 5}, 80%, 30%, 0)`);
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(ember.x, ember.y, radius, 0, Math.PI * 2);
      ctx.fill();
      survivors.push(ember);
    }

    ctx.restore();
    this.embers = survivors;
  }
}
