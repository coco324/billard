import type { Ball } from '../entities/Ball';
import type { Table } from '../entities/Table';
import { COLORS } from '../config/constants';

export class Renderer {
  private ctx: CanvasRenderingContext2D;

  constructor(private canvas: HTMLCanvasElement) {
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context not available');
    this.ctx = ctx;
  }

  clear(): void {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  drawTable(table: Table): void {
    const ctx = this.ctx;
    const { left, right, top, bottom } = table.bounds;

    // Cadre en bois : toute la table
    ctx.fillStyle = COLORS.cushion;
    ctx.fillRect(0, 0, table.width, table.height);

    // Tapis vert : la surface de jeu, à l'intérieur du cadre
    ctx.fillStyle = COLORS.cloth;
    ctx.fillRect(left, top, right - left, bottom - top);

    // Les 6 poches : des ronds noirs
    ctx.fillStyle = COLORS.pocket;
    for (const p of table.pockets) {
      ctx.beginPath();
      ctx.arc(p.x, p.y, table.pocketRadius, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawBall(ball: Ball): void {
    const ctx = this.ctx;
    const { position, color, radius } = ball;

    ctx.beginPath(); // start a new shape
    ctx.arc(position.x, position.y, radius, 0, Math.PI * 2); // full circle at the ball's position
    ctx.fillStyle = color; // use the ball's color
    ctx.fill(); // paint the circle
  }
}
