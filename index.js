console.log("1");

class Queue {
  constructor() {
    this.items = {};
    this.headIndex = 0;
    this.tailIndex = 0;
  }

  enqueue(item) {
    this.items[this.tailIndex] = item;
    this.tailIndex++;
  }

  dequeue() {
    if (this.isEmpty()) return null;
    let item = this.items[this.headIndex];
    delete this.items[this.headIndex];
    this.headIndex++;
    return item;
  }

  isEmpty() {
    return this.tailIndex === this.headIndex;
  }

  size() {
    return this.tailIndex - this.headIndex;
  }
}

function knightMoves(start, end) {
  const queue = new Queue();
  const firstKnight = new Knight(start);
  queue.enqueue(firstKnight);

  while (true) {
    const knight = queue.dequeue();
    for (const nextPosition of knight.nextPositions) {
      const nextKnight = new Knight(nextPosition, knight);
      if (nextKnight.toString() === end.join()) {
        return nextKnight.path.reverse();
      }
      queue.enqueue(nextKnight);
    }
  }
}

class Knight {
  static MOVE_VECTORS = [
    [1, 2],
    [2, 1],
    [2, -1],
    [1, -2],
    [-1, -2],
    [-2, -1],
    [-2, 1],
    [-1, 2],
  ];

  static createdKnights = new Map();

  static isValidPosition(position) {
    const [x, y] = position;
    if (x < 0 || x > 7) return false;
    if (y < 0 || y > 7) return false;
    if (this.createdKnights.has(position.join())) return false;
    return true;
  }

  constructor([x, y], predecessor = null) {
    this.x = x;
    this.y = y;
    this.predecessor = predecessor;
    Knight.createdKnights.set(this.toString(), this);
  }

  toString() {
    return this.position.join();
  }

  get position() {
    return [this.x, this.y];
  }

  get nextPositions() {
    let nextPositions = Knight.MOVE_VECTORS.map(([xOffset, yOffset]) => [
      this.x + xOffset,
      this.y + yOffset,
    ]);
    nextPositions = nextPositions.filter(Knight.isValidPosition.bind(Knight));
    return nextPositions;
  }

  get path() {
    if (this.predecessor === null) return [this.position];
    return [this.position, ...this.predecessor.path];
  }
}

console.log(knightMoves([0, 0], [7, 7]));
