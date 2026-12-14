import Node from "./node";
import Player from "../players/player";

class Chain {
  head: Node | null;
  tail: Node | null;
  activePlayer: Player;
  chained?: boolean;
  length: number;

  /**
   * Starts a loop walk from one of the mover's dots.
   * @param start The first dot in the walk.
   * @param activePlayer The player whose dots form the loop.
   */
  constructor(start: Node, activePlayer: Player) {
    this.head = null;
    this.tail = null;
    this.length = 0;
    this.chained = false;
    this.activePlayer = activePlayer;
    this.push(start);
  }

  /**
   * Appends a dot to the end of the walk.
   * @param node The next dot in the loop.
   */
  push(node: Node): Chain {
    if (this.length === 0) {
      this.head = node;
      this.tail = node;
    } else {
      this.tail!.next = node;
      this.tail = node;
    }

    this.length++;
    return this;
  }

  /**
   * Lists the walk's dots in order, stopping if the links ever cycle.
   */
  points(): { x: number; y: number }[] {
    const points: { x: number; y: number }[] = [];
    let current = this.head;
    const seen = new Set<Node>();
    while (current && !seen.has(current)) {
      seen.add(current);
      points.push({ x: current.x, y: current.y });
      current = current.next;
    }
    return points;
  }

  /**
   * Reports whether a dot is already one of the walk's positions.
   * @param newNode The dot to look for.
   */
  isNodeInCurrentChain(newNode: Node): boolean {
    let current = this.head;

    while (current) {
      if (newNode.x === current.x && newNode.y === current.y) return true;
      current = current.next;
    }

    return false;
  }

  /**
   * Marks the walk closed when the candidate is the first dot.
   * @param candidate The dot just chosen as the next step.
   */
  checkForCompleteChain(candidate: Node): boolean {
    if (!this.head) return false;

    this.chained = this.head.x === candidate.x && this.head.y === candidate.y;
    return this.chained;
  }
}

export default Chain;
