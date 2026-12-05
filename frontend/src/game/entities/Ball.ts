import { Vector2 } from '../utils/Vector2';
import { BALL_RADIUS } from '../config/constants';

export class Ball {
  position: Vector2;
  radius = BALL_RADIUS;

  constructor(
    x: number,
    y: number,
    public color: string,
  ) {
    this.position = new Vector2(x, y);
  }
}
