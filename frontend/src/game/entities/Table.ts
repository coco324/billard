import { Vector2 } from '../utils/Vector2';
import { TABLE_WIDTH, TABLE_HEIGHT, CUSHION_SIZE, POCKET_RADIUS } from '../config/constants';

export class Table {
  width = TABLE_WIDTH;
  height = TABLE_HEIGHT;
  cushion = CUSHION_SIZE;
  pocketRadius = POCKET_RADIUS;
  pockets: Vector2[] = [];

  constructor() {
    const { left, right, top, bottom } = this.bounds;
    const midX = this.width / 2;

    // 4 coin pockets (slightly pushed into the corners) + 2 side pockets
    const inset = this.pocketRadius * 0.3;
    this.pockets = [
      new Vector2(left + inset, top + inset),
      new Vector2(midX, top - inset),
      new Vector2(right - inset, top + inset),
      new Vector2(left + inset, bottom - inset),
      new Vector2(midX, bottom + inset),
      new Vector2(right - inset, bottom - inset),
    ];
  }

  /** Playing surface limits (inside the cushions). */
  get bounds() {
    return {
      left: this.cushion,
      right: this.width - this.cushion,
      top: this.cushion,
      bottom: this.height - this.cushion,
    };
  }
}
