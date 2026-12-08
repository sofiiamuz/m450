/** Hands out increasing ids: 1, 2, 3, ... */
export class IdGenerator {
  private current = 0;

  next(): number {
    this.current++;
    return this.current;
  }
}
