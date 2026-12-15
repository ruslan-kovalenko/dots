import { io, Socket } from "socket.io-client";
import type { GameState, Player } from "rules";
import PlayerService from "./player.service";

class SocketioService {
  private static instance: SocketioService;
  private socket: Socket | null = null;

  /**
   * Keeps the socket client on the single shared object.
   */
  private constructor() {
    this.socket = null;
  }

  /**
   * Returns the one socket client, creating it the first time.
   */
  static getInstance(): SocketioService {
    if (!SocketioService.instance) {
      SocketioService.instance = new SocketioService();
    }
    return SocketioService.instance;
  }

  /**
   * Opens the socket and forwards match updates to the page.
   * @param onState Called with each match snapshot.
   * @param onRefused Called when this window is turned away from a computer game.
   */
  setupSocketConnection(onState: (state: GameState) => void, onRefused?: () => void): void {
    if (this.socket) return;

    const storageUserId = sessionStorage.getItem("userId");
    const userPayload = storageUserId
      ? {
          query: {
            userId: storageUserId,
          },
        }
      : {};

    const endpoint = import.meta.env.VITE_SOCKET_ENDPOINT || window.location.origin;
    this.socket = io(endpoint, userPayload);
    this.socket.on("register-player", (player: Player) => {
      PlayerService.setPlayer(player);
    });
    this.socket.on("users", (users: Player[]) => {
      PlayerService.setRival(users);
    });
    this.socket.on("get-node-storage", (state: GameState) => {
      onState(state);
    });
    this.socket.on("seat-refused", () => {
      onRefused?.();
    });
  }

  /**
   * Sends the first player's choice of a person or the computer.
   * @param opponent The opponent the first player chose.
   */
  chooseOpponent(opponent: "person" | "computer"): void {
    this.socket?.emit("choose-opponent", { opponent });
  }

  /**
   * Closes this window's socket.
   */
  disconnect(): void {
    if (!this.socket) return;
    this.socket.disconnect();
    this.socket = null;
  }

  /**
   * Asks the server to place a dot at one intersection.
   * @param x The grid column.
   * @param y The grid row.
   */
  sendNewNode(x: number, y: number): void {
    this.socket?.emit("send-new-node", { x, y });
  }

  /**
   * Asks the server to record this player's request to stop.
   */
  sendEndGame(): void {
    this.socket?.emit("send-end-game");
  }
}

export default SocketioService;
