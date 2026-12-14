import { buildIntersections } from "./board";
import { strictlyInside } from "./geometry";
import Player from "./players/player";
import ChainService from "./services/chain.service";
import CoordinateService from "./services/coordinate.service";
import NodeStorage from "./services/node-storage.service";
import ScoreService from "./services/score.service";

export type Phase = "waiting" | "playing" | "ended";
export type Order = 1 | 2;
export type Opponent = "person" | "computer" | null;

export const COMPUTER_ID = "computer";

export interface Area {
  ownerOrder: Order;
  outline: { x: number; y: number }[];
  interior: { x: number; y: number }[];
  imprisoned: { x: number; y: number; order: Order }[];
}

export interface GameResult {
  scores: { 1: number; 2: number };
  winner: 1 | 2 | "tie";
}

export interface GameState {
  phase: Phase;
  activeOrder: Order | null;
  storage: { x: number; y: number; order: Order; isTrapped: boolean }[];
  areas: { ownerOrder: Order; outline: { x: number; y: number }[]; interior: { x: number; y: number }[] }[];
  scores: { 1: number; 2: number };
  endRequests: Order[];
  result: GameResult | null;
  opponent: Opponent;
}

class Match {
  static phase: Phase = "waiting";
  static activeOrder: Order | null = null;
  static endRequests: Order[] = [];
  static scores: { 1: number; 2: number } = { 1: 0, 2: 0 };
  static areas: Area[] = [];
  static result: GameResult | null = null;
  static players: Player[] = [];
  static opponent: Opponent = null;

  /**
   * Clears the match, the dots, and the board back to an empty waiting game.
   */
  static reset(): void {
    this.phase = "waiting";
    this.activeOrder = null;
    this.endRequests = [];
    this.scores = { 1: 0, 2: 0 };
    this.areas = [];
    this.result = null;
    this.players = [];
    this.opponent = null;
    NodeStorage.storage = [];
    CoordinateService.coordinates = buildIntersections();
    ChainService.drawnSignatures = [];
  }

  /**
   * Copies the seated players and starts play when both orders are present.
   * @param players The people and computer currently seated.
   */
  static sync(players: Player[]): void {
    this.players = players.filter((player) => player.order === 1 || player.order === 2);
    if (this.phase === "waiting" && this.players.some((player) => player.order === 1) && this.players.some((player) => player.order === 2)) {
      this.phase = "playing";
      this.activeOrder = 1;
      const second = this.players.find((player) => player.order === 2);
      this.opponent = second?.id === COMPUTER_ID ? "computer" : "person";
    }
  }

  /**
   * Records whether the first player is waiting for a person or for the computer.
   * @param kind The opponent the first player chose.
   */
  static chooseOpponent(kind: "person" | "computer"): void {
    if (this.phase !== "waiting") return;
    if (!this.players.some((player) => player.order === 1) || this.players.some((player) => player.order === 2)) return;
    this.opponent = kind;
  }

  /**
   * Places one dot for the active player and passes the turn when the placement is legal.
   * @param order The player who is trying to move.
   * @param x The grid column of the intersection.
   * @param y The grid row of the intersection.
   */
  static place(order: Order, x: number, y: number): boolean {
    if (this.phase !== "playing" || order !== this.activeOrder) return false;

    const coordinate = CoordinateService.coordinates.find((item) => item.x === x && item.y === y);
    const player = this.players.find((item) => item.order === order);
    if (!coordinate || coordinate.isTrapped || !player) return false;

    const node = NodeStorage.add(coordinate, player);
    if (!node) return false;

    this.capture(player);

    if (!this.hasFree()) this.finish();
    else this.activeOrder = order === 1 ? 2 : 1;

    return true;
  }

  /**
   * Records a request to stop, ending a computer game at once and a two-person game only after both agree.
   * @param order The player who asked to stop.
   */
  static requestEnd(order: Order): void {
    if (this.phase !== "playing") return;
    if (this.opponent === "computer") {
      if (order !== 1) return;
      if (!this.endRequests.includes(order)) this.endRequests.push(order);
      this.finish();
      return;
    }
    if (!this.endRequests.includes(order)) this.endRequests.push(order);
    if (this.endRequests.includes(1) && this.endRequests.includes(2)) this.finish();
  }

  /**
   * Returns a copy of the match that clients can draw.
   */
  static snapshot(): GameState {
    return {
      phase: this.phase,
      activeOrder: this.activeOrder,
      storage: (NodeStorage.storage || []).map((node) => ({
        x: node.x,
        y: node.y,
        order: node.player.order,
        isTrapped: node.isTrapped,
      })),
      areas: this.areas.map((area) => ({
        ownerOrder: area.ownerOrder,
        outline: area.outline.map((point) => ({ x: point.x, y: point.y })),
        interior: area.interior.map((point) => ({ x: point.x, y: point.y })),
      })),
      scores: { 1: this.scores[1], 2: this.scores[2] },
      endRequests: [...this.endRequests],
      opponent: this.opponent,
      result: this.result
        ? { scores: { 1: this.result.scores[1], 2: this.result.scores[2] }, winner: this.result.winner }
        : null,
    };
  }

  /**
   * Adds any new imprisoned opponent dots to the mover's score and records the area.
   * @param player The player who just placed a dot.
   */
  private static capture(player: Player): void {
    const [added, outlines] = ScoreService.getPlayerScore(player);
    this.scores[player.order] += added;

    outlines.forEach((outline) => {
      const interior = CoordinateService.coordinates
        .filter((coordinate) => strictlyInside(coordinate, outline))
        .map((coordinate) => ({ x: coordinate.x, y: coordinate.y }));
      const imprisoned = (NodeStorage.storage || [])
        .filter((node) => strictlyInside(node, outline))
        .map((node) => ({ x: node.x, y: node.y, order: node.player.order }));
      if (!imprisoned.some((dot) => dot.order !== player.order)) return;
      this.areas.push({ ownerOrder: player.order, outline, interior, imprisoned });
    });
  }

  /**
   * Reports whether any intersection can still receive a dot.
   */
  private static hasFree(): boolean {
    return CoordinateService.coordinates.some((coordinate) => {
      if (coordinate.isTrapped) return false;
      return !(NodeStorage.storage || []).some((node) => node.x === coordinate.x && node.y === coordinate.y);
    });
  }

  /**
   * Ends the match and names the winner from the imprisoned-dot totals.
   */
  private static finish(): void {
    if (this.phase === "ended") return;
    this.phase = "ended";
    this.activeOrder = null;
    const winner = this.scores[1] === this.scores[2] ? "tie" : this.scores[1] > this.scores[2] ? 1 : 2;
    this.result = { scores: { 1: this.scores[1], 2: this.scores[2] }, winner };
  }
}

export default Match;
