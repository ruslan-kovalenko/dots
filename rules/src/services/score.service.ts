import Player from "../players/player";
import Chain from "../types/chain";
import Node from "../types/node";
import NodeStorage from "./node-storage.service";
import Lookup from "../strategy/lookup";
import sort from "../helpers/sort";
import ChainService from "./chain.service";
import CoordinateService from "./coordinate.service";
import { Point, strictlyInside } from "../geometry";

class ScoreService {
  /**
   * Counts newly imprisoned opponent dots and returns the loops that captured them.
   * @param player The player who just placed a dot.
   */
  static getPlayerScore(player: Player): [number, Point[][]] {
    const playerStorage = NodeStorage.getActivePlayerUntrappedNodes(player);
    const playerFreeNodes = NodeStorage.getActivePlayerFreeNodes(player);
    const playerHasChains = playerStorage.some((node: Node) => node.partOfChain);

    if (playerFreeNodes.length < 4 && !playerHasChains) return [0, []];

    const rivalStorage = sort(NodeStorage.getRivalNodes(player));

    if (!rivalStorage.length) return [0, []];

    return this.findPlayerChainsAndGetScore(playerStorage, player, rivalStorage);
  }

  /**
   * Walks from each free dot and adds the score of every loop that closes.
   * @param storage The mover's dots that may start a walk.
   * @param player The mover.
   * @param rivalStorage The opponent dots that can be imprisoned.
   */
  static findPlayerChainsAndGetScore(storage: Node[], player: Player, rivalStorage: Node[]): [number, Point[][]] {
    let score = 0;
    const outlines: Point[][] = [];

    storage.forEach((node: Node) => {
      if (node.partOfChain || node.isTrapped) return;

      const chain = new Chain(node, player);
      Lookup.starter(chain, storage);

      if (!chain.chained) {
        NodeStorage.resetNexts();
        return;
      }

      const captured = this.captureChain(chain, rivalStorage);
      NodeStorage.resetNexts();

      if (!captured) return;

      score += captured.score;
      outlines.push(captured.outline);
    });

    return [score, outlines];
  }

  /**
   * Scores a closed walk when it imprisons at least one opponent dot, and marks that interior out of play.
   * @param chain The closed walk.
   * @param rivalStorage The opponent dots that may lie inside it.
   */
  static captureChain(chain: Chain, rivalStorage: Node[]): { score: number; outline: Point[] } | null {
    const outline = chain.points();

    if (outline.length < 4) return null;

    const signature = ChainService.signature(chain);

    if (ChainService.isChainDrawn(signature)) return null;

    const opponents = rivalStorage.filter((node) => !node.isTrapped && strictlyInside(node, outline));

    if (!opponents.length) return null;

    opponents.forEach((node) => {
      node.isTrapped = true;
    });

    (NodeStorage.storage || []).forEach((node) => {
      if (node.player.id === chain.activePlayer.id && strictlyInside(node, outline)) node.isTrapped = true;
    });

    CoordinateService.markAsTrapped(outline, chain.activePlayer);
    ChainService.remember(signature);
    NodeStorage.flagChainNodes(chain);
    return { score: opponents.length, outline };
  }
}

export default ScoreService;
