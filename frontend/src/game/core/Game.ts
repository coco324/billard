import { Table } from '../entities/Table';
import { Ball } from '../entities/Ball';
import { Renderer } from '../rendering/Renderer';
import { COLORS } from '../config/constants';

export class Game {
  private table = new Table();
  private balls: Ball[] = [];
  private renderer: Renderer;
  private frameId = 0;

  constructor(canvas: HTMLCanvasElement) {
    canvas.width = this.table.width;
    canvas.height = this.table.height;
    this.renderer = new Renderer(canvas);
    this.setupBalls();
  }

  /** Place the balls like a real English pool (blackball) game. */
  private setupBalls(): void {
    // Cue ball
    this.balls.push(new Ball(215, 200, COLORS.cueBall));

    // Row 1 (1 ball)
    this.balls.push(new Ball(585, 200, COLORS.red));

    // Row 2 (2 balls)
    this.balls.push(new Ball(603, 190, COLORS.yellow));
    this.balls.push(new Ball(603, 210, COLORS.red));

    // Row 3 (3 balls, black in the middle)
    this.balls.push(new Ball(621, 180, COLORS.red));
    this.balls.push(new Ball(621, 200, COLORS.black));
    this.balls.push(new Ball(621, 220, COLORS.yellow));

    // Row 4 (4 balls)
    this.balls.push(new Ball(639, 170, COLORS.yellow));
    this.balls.push(new Ball(639, 190, COLORS.red));
    this.balls.push(new Ball(639, 210, COLORS.yellow));
    this.balls.push(new Ball(639, 230, COLORS.red));

    // Row 5 (5 balls)
    this.balls.push(new Ball(657, 160, COLORS.red));
    this.balls.push(new Ball(657, 180, COLORS.yellow));
    this.balls.push(new Ball(657, 200, COLORS.yellow));
    this.balls.push(new Ball(657, 220, COLORS.red));
    this.balls.push(new Ball(657, 240, COLORS.yellow));
  }

  start(): void {
    this.frameId = requestAnimationFrame(this.loop);
  }

  stop(): void {
    cancelAnimationFrame(this.frameId);
  }

  private loop = (): void => {
    this.render();
    this.frameId = requestAnimationFrame(this.loop);
  };

  private render(): void {
    this.renderer.clear();
    this.renderer.drawTable(this.table);
    this.balls.forEach((ball) => this.renderer.drawBall(ball));
  }
}
