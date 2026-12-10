interface Point {
  x: number;
  y: number;
}

interface TrailSample extends Point {
  bornAt: number;
}

interface SpringNode extends Point {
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

const MAX_TRAIL_POINTS = 120;
const TRAIL_SAMPLE_DISTANCE = 4;
const MAX_TRAIL_AGE = 2200;
const MAX_TRAIL_DISTANCE = MAX_TRAIL_POINTS * TRAIL_SAMPLE_DISTANCE;
const SPRING_DAMPENING = 0.18;
const STRAND_FADE_BAND_SIZE = 6;
const MAX_EMBERS = 8;
const EMBER_LIFETIME = 560;
const TRAIL_STRANDS = [
  { nodes: 56, spread: -18, phase: 0.2, spring: 0.235, friction: 0.78, tension: 0.988, width: 0.72, blur: 4, head: "rgba(37, 99, 235, 0.72)", mid: "rgba(37, 99, 235, 0.38)" },
  { nodes: 48, spread: -9, phase: 1.1, spring: 0.275, friction: 0.77, tension: 0.987, width: 0.86, blur: 4.5, head: "rgba(14, 165, 233, 0.88)", mid: "rgba(56, 189, 248, 0.54)" },
  { nodes: 60, spread: 0, phase: 2.3, spring: 0.3, friction: 0.75, tension: 0.986, width: 1.12, blur: 5, head: "rgba(186, 230, 253, 1)", mid: "rgba(56, 189, 248, 0.68)" },
  { nodes: 44, spread: 9, phase: 3.6, spring: 0.265, friction: 0.78, tension: 0.987, width: 0.86, blur: 4.5, head: "rgba(56, 189, 248, 0.86)", mid: "rgba(14, 165, 233, 0.5)" },
  { nodes: 52, spread: 18, phase: 4.7, spring: 0.225, friction: 0.8, tension: 0.988, width: 0.72, blur: 4, head: "rgba(37, 99, 235, 0.7)", mid: "rgba(14, 165, 233, 0.36)" },
];

export class EmberCursor {
  private target: Point = { x: 0, y: 0 };
  private trail: TrailSample[] = [];
  private renderPoints = Array.from({ length: MAX_TRAIL_POINTS + 1 }, () => ({ x: 0, y: 0 }));
  private strands: Array<{ nodes: SpringNode[] }> = TRAIL_STRANDS.map((strand) => ({
    nodes: Array.from({ length: strand.nodes }, () => ({ x: 0, y: 0, vx: 0, vy: 0 })),
  }));
  private embers: EmberParticle[] = [];
  private active = false;
  private initialized = false;
  private trailOpacity = 0;
  private lastSpawnAt = 0;
  private lastSpawnPoint: Point = { x: 0, y: 0 };

  setPointer(x: number, y: number) {
    const point = { x, y };
    const startingNewTrail = !this.initialized || !this.active;
    this.target = point;
    this.active = true;

    if (startingNewTrail) {
      this.trail = [{ ...point, bornAt: performance.now() }];
      this.resetStrands(point);
      this.lastSpawnPoint = point;
      this.trailOpacity = 0;
      this.initialized = true;
      return;
    }

    this.appendPointerSamples(point, performance.now());
  }

  private resetStrands(point: Point) {
    for (const strand of this.strands) {
      for (const node of strand.nodes) {
        node.x = point.x;
        node.y = point.y;
        node.vx = 0;
        node.vy = 0;
      }
    }
  }

  private appendPointerSamples(point: Point, now: number) {
    const lastSample = this.trail[this.trail.length - 1];
    if (!lastSample) {
      this.trail.push({ ...point, bornAt: now });
      return;
    }

    let startX = lastSample.x;
    let startY = lastSample.y;
    let dx = point.x - startX;
    let dy = point.y - startY;
    let distance = Math.hypot(dx, dy);
    if (distance < TRAIL_SAMPLE_DISTANCE) return;

    // Keep only the newest bounded span after a very large pointer jump.
    if (distance > MAX_TRAIL_DISTANCE) {
      const retainedRatio = MAX_TRAIL_DISTANCE / distance;
      startX = point.x - dx * retainedRatio;
      startY = point.y - dy * retainedRatio;
      dx = point.x - startX;
      dy = point.y - startY;
      distance = MAX_TRAIL_DISTANCE;
      this.trail.length = 0;
    }

    const sampleCount = Math.min(MAX_TRAIL_POINTS, Math.floor(distance / TRAIL_SAMPLE_DISTANCE));
    for (let index = 1; index <= sampleCount; index++) {
      const distanceAlong = Math.min(index * TRAIL_SAMPLE_DISTANCE, distance);
      if (distanceAlong >= distance) continue;
      const progress = distanceAlong / distance;
      this.trail.push({
        x: startX + dx * progress,
        y: startY + dy * progress,
        bornAt: now,
      });
      if (this.trail.length > MAX_TRAIL_POINTS) this.trail.shift();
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
      this.trailOpacity += (1 - this.trailOpacity) * 0.24;

      const travel = Math.hypot(
        this.target.x - this.lastSpawnPoint.x,
        this.target.y - this.lastSpawnPoint.y,
      );
      if (travel > 20 && now - this.lastSpawnAt > 34) {
        this.spawnEmber(now);
        this.lastSpawnPoint = { ...this.target };
        this.lastSpawnAt = now;
      }
    } else {
      this.trailOpacity *= Math.pow(0.94, dt);
      if (this.trailOpacity < 0.008 && this.embers.length === 0) {
        this.initialized = false;
        this.trail = [];
        return;
      }
    }

    while (this.trail.length > 0 && now - this.trail[0].bornAt > MAX_TRAIL_AGE) {
      this.trail.shift();
    }

    const pointCount = this.updateRenderPoints();
    if (this.active && pointCount >= 2) this.updateStrands(pointCount, now, dt);
    this.drawTrail(ctx, pointCount);
    this.drawEmbers(ctx, now, dt);
  }

  private updateRenderPoints() {
    const pointCount = this.trail.length + 1;
    this.renderPoints[0].x = this.target.x;
    this.renderPoints[0].y = this.target.y;
    for (let index = 1; index < pointCount; index++) {
      const sample = this.trail[this.trail.length - index];
      this.renderPoints[index].x = sample.x;
      this.renderPoints[index].y = sample.y;
    }
    return pointCount;
  }

  private updateStrands(pointCount: number, now: number, dt: number) {
    for (const [strandIndex, strandConfig] of TRAIL_STRANDS.entries()) {
      const nodes = this.strands[strandIndex].nodes;
      let spring = strandConfig.spring;

      for (let index = 0; index < nodes.length; index++) {
        const progress = index / (nodes.length - 1);
        const pointPosition = progress * (pointCount - 1);
        const lowerIndex = Math.floor(pointPosition);
        const upperIndex = Math.min(pointCount - 1, lowerIndex + 1);
        const pointMix = pointPosition - lowerIndex;
        const centerX = this.renderPoints[lowerIndex].x +
          (this.renderPoints[upperIndex].x - this.renderPoints[lowerIndex].x) * pointMix;
        const centerY = this.renderPoints[lowerIndex].y +
          (this.renderPoints[upperIndex].y - this.renderPoints[lowerIndex].y) * pointMix;
        const before = this.renderPoints[Math.max(0, lowerIndex - 1)];
        const after = this.renderPoints[Math.min(pointCount - 1, upperIndex + 1)];
        const tangentX = after.x - before.x;
        const tangentY = after.y - before.y;
        const tangentLength = Math.hypot(tangentX, tangentY) || 1;
        const tangentUnitX = tangentX / tangentLength;
        const tangentUnitY = tangentY / tangentLength;
        const normalX = -tangentY / tangentLength;
        const normalY = tangentX / tangentLength;
        const waveEnvelope = Math.sin(progress * Math.PI);
        const ripple = Math.sin(progress * Math.PI * (4 + strandIndex * 0.25) - now * 0.0018 + strandConfig.phase) * 26;
        const drift = Math.sin(progress * Math.PI * (1.6 + strandIndex * 0.1) + now * 0.0008 + strandConfig.phase * 1.7) * 12;
        const normalOffset = strandConfig.spread * progress + (ripple + drift) * waveEnvelope;
        const alongOffset = Math.cos(progress * Math.PI * (4 + strandIndex * 0.18) - now * 0.0013 + strandConfig.phase) * 18 * waveEnvelope;
        const targetX = centerX + normalX * normalOffset + tangentUnitX * alongOffset;
        const targetY = centerY + normalY * normalOffset + tangentUnitY * alongOffset;
        const node = nodes[index];
        const leader = index > 0 ? nodes[index - 1] : null;

        node.vx += (targetX - node.x) * spring * dt;
        node.vy += (targetY - node.y) * spring * dt;
        if (leader) {
          node.vx += leader.vx * SPRING_DAMPENING * dt;
          node.vy += leader.vy * SPRING_DAMPENING * dt;
        }
        node.vx *= Math.pow(strandConfig.friction, dt);
        node.vy *= Math.pow(strandConfig.friction, dt);
        node.x += node.vx * dt;
        node.y += node.vy * dt;

        spring *= strandConfig.tension;
      }
    }
  }

  private spawnEmber(now: number) {
    if (this.embers.length >= MAX_EMBERS) this.embers.shift();

    const angle = Math.random() * Math.PI * 2;
    const speed = 0.06 + Math.random() * 0.24;
    this.embers.push({
      x: this.target.x + (Math.random() - 0.5) * 8,
      y: this.target.y + (Math.random() - 0.5) * 8,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 0.16,
      radius: 0.7 + Math.random() * 0.9,
      bornAt: now,
      lifetime: EMBER_LIFETIME * (0.65 + Math.random() * 0.55),
      hue: Math.random() < 0.7 ? 198 : 212,
    });
  }

  private drawTrail(ctx: CanvasRenderingContext2D, pointCount: number) {
    if (pointCount < 2) return;

    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    for (const [strandIndex, strand] of TRAIL_STRANDS.entries()) {
      const path = this.strands[strandIndex].nodes;
      const nodeCount = path.length;
      for (let start = 0; start < nodeCount - 1; start += STRAND_FADE_BAND_SIZE) {
        const end = Math.min(start + STRAND_FADE_BAND_SIZE, nodeCount - 1);
        const progress = start / (nodeCount - 1);
        const fade = Math.pow(1 - progress, 1.35) * this.trailOpacity;
        const gradient = ctx.createLinearGradient(
          path[start].x,
          path[start].y,
          path[end].x,
          path[end].y,
        );
        gradient.addColorStop(0, strand.head);
        gradient.addColorStop(0.62, strand.mid);
        gradient.addColorStop(1, "rgba(37, 99, 235, 0.12)");

        ctx.beginPath();
        ctx.moveTo(path[start].x, path[start].y);
        for (let index = start; index < end; index++) {
          const previous = path[Math.max(0, index - 1)];
          const current = path[index];
          const next = path[index + 1];
          const following = path[Math.min(nodeCount - 1, index + 2)];
          ctx.bezierCurveTo(
            current.x + (next.x - previous.x) / 6,
            current.y + (next.y - previous.y) / 6,
            next.x - (following.x - current.x) / 6,
            next.y - (following.y - current.y) / 6,
            next.x,
            next.y,
          );
        }
        ctx.strokeStyle = gradient;

        // A soft halo sits behind the fading core without widening the streak itself.
        ctx.globalAlpha = fade * 0.2;
        ctx.lineWidth = strand.width * 3.5;
        ctx.shadowColor = strand.head;
        ctx.shadowBlur = strand.blur * 2;
        ctx.stroke();

        ctx.globalAlpha = fade;
        ctx.lineWidth = strand.width;
        ctx.shadowColor = strand.mid;
        ctx.shadowBlur = Math.min(strand.blur, 3);
        ctx.stroke();
      }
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

      const alpha = (1 - progress) * 0.18;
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
