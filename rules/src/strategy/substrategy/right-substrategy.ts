import BPHelper from '../blank-point-helper';
import ISubstrategy from './ISubstrategy';
import Node from '../../types/node';
import NextNode from './next-node';
import UpRightSubstrategy from './upright-substrategy';
import UpSubstrategy from './up-substrategy';
import RightDownSubstrategy from './rightdown-substrategy';
import DownSubstrategy from './down-substrategy';
import { GeneralDirection } from '../lookup-direction';

class RightSubstrategy implements ISubstrategy {
  /**
   * Finds the next loop step when the walk is moving right.
   * @param prevNeighbor The dot the walk just left.
   * @param storageNodes The mover's dots that can form the next step.
   * @param generalDirection Clockwise or counterclockwise progress around the loop.
   */
  /**
   * Finds the next loop step when the walk is moving right.
   * @param prevNeighbor The dot the walk just left.
   * @param storageNodes The mover's dots that can form the next step.
   * @param generalDirection Clockwise or counterclockwise progress around the loop.
   */
  nextNodeFilterSearch(prevNeighbor: Node, storageNodes: Node[], generalDirection: GeneralDirection): NextNode[] {
    const { x: prevNeightborX, y: prevNeighborY } = prevNeighbor;
    let result: NextNode[] = [];

    storageNodes.forEach((node: Node) => {
      if (node.x === prevNeightborX && node.y - 1 === prevNeighborY && !BPHelper.upSubstrategyBlankPoint(node, storageNodes, generalDirection))
        result.push({ node, substrategy: new UpSubstrategy() });
      if (node.x - 1 === prevNeightborX && node.y - 1 === prevNeighborY && !BPHelper.rightUpSubstrategyBlankPoint(node, storageNodes, generalDirection))
        result.push({ node, substrategy: new UpRightSubstrategy() });
      if (node.x - 1 === prevNeightborX && node.y === prevNeighborY && !BPHelper.rightSubstrategyBlankPoint(node, storageNodes, generalDirection))
        result.push({ node, substrategy: new RightSubstrategy() });
      if (node.x - 1 === prevNeightborX && node.y + 1 === prevNeighborY && !BPHelper.rightDownSubstrategyBlankPoint(node, storageNodes, generalDirection))
        result.push({ node, substrategy: new RightDownSubstrategy() });
      if (node.x === prevNeightborX && node.y + 1 === prevNeighborY && !BPHelper.downSubstrategyBlankPoint(node, storageNodes, generalDirection))
        result.push({ node, substrategy: new DownSubstrategy() });
    });

    return result;
  }
}

export default RightSubstrategy;