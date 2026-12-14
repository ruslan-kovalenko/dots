import Player from '../players/player';
import Coordinate from '../types/coordinate';
import Chain from '../types/chain';
import Node from '../types/node';

class NodeStorage {
  static storage: Node[];

  /**
   * Stores a new dot when that intersection is not already occupied.
   * @param coordinates The intersection receiving the dot.
   * @param player The owner of the new dot.
   */
  static add(coordinates: Coordinate, player: Player): Node | undefined {
    if (!this.storage) this.storage = [];

    const { x, y } = coordinates;
    const node = new Node(x, y, player, coordinates);

    const isNodeInStorage = this.storage.find(item => item.x === x && item.y === y);

    if (isNodeInStorage) return;

    this.storage.push(node);
    return node;
  }

  /**
   * Replaces the stored dots with another list.
   * @param storage The dots that become the current board.
   */
  static setStorage(storage: Node[]): Node[] {
    this.storage = storage;

    return this.storage;
  }

  /**
   * Returns every stored dot that belongs to one player.
   * @param player The owner to match.
   */
  static getActivePlayerNodes(player: Player): Node[] {
    if (!this.storage || !this.storage.length) return [];

    return this.storage.filter(node => node.player.id === player.id);
  }
  
  /**
   * Returns the player's dots that are not imprisoned inside an area.
   * @param player The owner to match.
   */
  static getActivePlayerUntrappedNodes(player: Player): Node[] {
    if (!this.storage || !this.storage.length) return [];

    return this.storage.filter(node => node.player.id === player.id && !node.isTrapped);
  }
  
  /**
   * Returns the player's dots that are not yet part of a drawn loop.
   * @param player The owner to match.
   */
  static getActivePlayerFreeNodes(player: Player): Node[] {
    if (!this.storage || !this.storage.length) return [];

    return this.storage.filter(node => node.player.id === player.id && !node.partOfChain);
  }

  /**
   * Returns the stored dots that belong to someone else.
   * @param player The player whose dots are excluded.
   */
  static getRivalNodes(player: Player): Node[] {
    if (!this.storage.length) return [];

    return this.storage.filter(node => node.player.id !== player.id);
  }

  /**
   * Marks every dot in a closed walk so it is not used to start another loop.
   * @param chain The walk whose dots are marked.
   */
  static flagChainNodes(chain: Chain) {
    let current = chain.head;

    while (current) {
      current.partOfChain = true;
      current = current.next;
    }
  }
  
  /**
   * Clears the temporary next-step links left by a walk.
   */
  static resetNexts(): void {
    this.storage.forEach((node: Node) => {
      node.next = null;
    });
  }
}

export default NodeStorage;