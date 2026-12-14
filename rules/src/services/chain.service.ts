import Player from "../players/player";
import Chain from "../types/chain";

class ChainService {
  static drawnSignatures: string[] = [];

  /**
   * Builds a stable identity for a closed walk, independent of start point.
   * @param chain The walk whose dots are signed.
   */
  static signature(chain: Chain): string {
    return chain
      .points()
      .map((point) => `${point.x},${point.y}`)
      .sort()
      .join("|");
  }

  /**
   * Records a closed walk so the same loop is not scored again.
   * @param signature The identity returned for that walk.
   */
  static remember(signature: string): void {
    if (!this.drawnSignatures.includes(signature)) this.drawnSignatures.push(signature);
  }

  /**
   * Keeps only the loops that belong to the rival.
   * @param chains The loops to filter.
   * @param _activePlayer The mover, accepted but not used in the filter.
   * @param rivalPlayer The player whose loops are kept.
   */
  static getRivalChains(chains: Chain[], _activePlayer: Player, rivalPlayer: Player): Chain[] {
    return chains.filter((chain: Chain) => chain.activePlayer.id === rivalPlayer.id);
  }

  /**
   * Reports whether this closed walk was already recorded.
   * @param signature The identity of the walk.
   */
  static isChainDrawn(signature: string): boolean {
    return this.drawnSignatures.some((drawn) => drawn === signature);
  }
}

export default ChainService;
