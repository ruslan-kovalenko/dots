import type { Player } from "rules";

class PlayerService {
  static player: Player | null = null;
  static rival: Player | null = null;
  static pendingUsers: Player[] | null = null;
  static playerObserver: ((player: Player) => void) | null = null;
  static rivalObserver: ((rival: Player | null) => void) | null = null;

  /**
   * Stores this window's player and remembers the id for a later reconnect.
   * @param player The player assigned to this window.
   */
  static setPlayer(player: Player): void {
    this.player = player;
    sessionStorage.setItem("userId", player.id.toString());
    this.playerObserver?.(player);
    if (this.pendingUsers) this.setRival(this.pendingUsers);
  }

  /**
   * Stores the other seated player once this window knows its own player.
   * @param users Everyone currently seated.
   */
  static setRival(users: Player[]): void {
    this.pendingUsers = users;
    if (!this.player) return;
    this.rival = users.find((user) => user.id !== this.player?.id) || null;
    this.rivalObserver?.(this.rival);
  }

  /**
   * Registers who should be told when this window's player is known.
   * @param observer The function called with that player.
   */
  static addPlayerObserver(observer: (player: Player) => void): void {
    this.playerObserver = observer;
  }

  /**
   * Registers who should be told when the other player changes.
   * @param observer The function called with that player, or with nothing when the seat is empty.
   */
  static addRivalObserver(observer: (rival: Player | null) => void): void {
    this.rivalObserver = observer;
  }
}

export default PlayerService;
