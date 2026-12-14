import Node from '../types/node';
import { GeneralDirection } from './lookup-direction';
import CoordinateService from '../services/coordinate.service';

export default class BlankPointHelper {
  /**
   * Asks whether the diagonal step up and left is blocked by a dot or trapped cell.
   * @param node The dot the walk would leave.
   * @param storageNodes The mover's dots that can occupy the next cell.
   * @param generalDirection Clockwise or counterclockwise progress around the loop.
   */
  static leftUpSubstrategyBlankPoint(node: Node, storageNodes: Node[], generalDirection: GeneralDirection) {
    return generalDirection === GeneralDirection.Clockwise ? 
      this.getBlankPointRightwards(node, storageNodes, true) : this.getBlankPointBottomwards(node, storageNodes, true);
  } 

  /**
   * Asks whether the straight step to the left is blocked by a dot or trapped cell.
   * @param node The dot the walk would leave.
   * @param storageNodes The mover's dots that can occupy the next cell.
   * @param generalDirection Clockwise or counterclockwise progress around the loop.
   */
  static leftSubstrategyBlankPoint(node: Node, storageNodes: Node[], generalDirection: GeneralDirection) {
    return generalDirection === GeneralDirection.Clockwise ? 
      this.getBlankPointUpwards(node, storageNodes) : this.getBlankPointBottomwards(node, storageNodes);
  }

  /**
   * Asks whether the diagonal step down and left is blocked by a dot or trapped cell.
   * @param node The dot the walk would leave.
   * @param storageNodes The mover's dots that can occupy the next cell.
   * @param generalDirection Clockwise or counterclockwise progress around the loop.
   */
  static leftDownSubstrategyBlankPoint(node: Node, storageNodes: Node[], generalDirection: GeneralDirection) {
    return generalDirection === GeneralDirection.Clockwise ? 
      this.getBlankPointUpwards(node, storageNodes, true) : this.getBlankPointRightwards(node, storageNodes, true);
  }

  /**
   * Asks whether the straight step downward is blocked by a dot or trapped cell.
   * @param node The dot the walk would leave.
   * @param storageNodes The mover's dots that can occupy the next cell.
   * @param generalDirection Clockwise or counterclockwise progress around the loop.
   */
  static downSubstrategyBlankPoint(node: Node, storageNodes: Node[], generalDirection: GeneralDirection) {
    return generalDirection === GeneralDirection.Clockwise ? 
      this.getBlankPointLeftwards(node, storageNodes) : this.getBlankPointRightwards(node, storageNodes);
  }

  /**
   * Asks whether the diagonal step down and right is blocked by a dot or trapped cell.
   * @param node The dot the walk would leave.
   * @param storageNodes The mover's dots that can occupy the next cell.
   * @param generalDirection Clockwise or counterclockwise progress around the loop.
   */
  static rightDownSubstrategyBlankPoint(node: Node, storageNodes: Node[], generalDirection: GeneralDirection) {
    return generalDirection === GeneralDirection.Clockwise ? 
      this.getBlankPointLeftwards(node, storageNodes, true) : this.getBlankPointUpwards(node, storageNodes, true);
  }

  /**
   * Asks whether the straight step to the right is blocked by a dot or trapped cell.
   * @param node The dot the walk would leave.
   * @param storageNodes The mover's dots that can occupy the next cell.
   * @param generalDirection Clockwise or counterclockwise progress around the loop.
   */
  static rightSubstrategyBlankPoint(node: Node, storageNodes: Node[], generalDirection: GeneralDirection) {
    return generalDirection === GeneralDirection.Clockwise ? 
      this.getBlankPointBottomwards(node, storageNodes) : this.getBlankPointUpwards(node, storageNodes);
  }

  /**
   * Asks whether the diagonal step up and right is blocked by a dot or trapped cell.
   * @param node The dot the walk would leave.
   * @param storageNodes The mover's dots that can occupy the next cell.
   * @param generalDirection Clockwise or counterclockwise progress around the loop.
   */
  static rightUpSubstrategyBlankPoint(node: Node, storageNodes: Node[], generalDirection: GeneralDirection) {
    return generalDirection === GeneralDirection.Clockwise ? 
      this.getBlankPointBottomwards(node, storageNodes, true) : this.getBlankPointLeftwards(node, storageNodes, true);
  }

  /**
   * Asks whether the straight step upward is blocked by a dot or trapped cell.
   * @param node The dot the walk would leave.
   * @param storageNodes The mover's dots that can occupy the next cell.
   * @param generalDirection Clockwise or counterclockwise progress around the loop.
   */
  static upSubstrategyBlankPoint(node: Node, storageNodes: Node[], generalDirection: GeneralDirection) {
    return generalDirection === GeneralDirection.Clockwise ? 
      this.getBlankPointRightwards(node, storageNodes) : this.getBlankPointLeftwards(node, storageNodes);
  }

  /**
   * Reports whether the cell one step left is occupied or trapped.
   * @param nextNode The dot the walk would leave.
   * @param storageItems The mover's dots that can occupy that cell.
   * @param onlyTrapped When set, an own dot does not count as blocking.
   */
  static getBlankPointLeftwards(nextNode: Node, storageItems: Node[], onlyTrapped = false): boolean {
    const ownNodeNext = onlyTrapped ? undefined : storageItems.find((node: Node) => 
      nextNode.x - node.x === 1 &&
      nextNode.y - node.y === 0
    );

    const trappedNodeNext = CoordinateService.getTrappedByCoordinates({x: nextNode.x - 1, y: nextNode.y} as Node);

    return trappedNodeNext || ownNodeNext ? true : false;
  }

  /**
   * Reports whether the cell one step up is occupied or trapped.
   * @param nextNode The dot the walk would leave.
   * @param storageItems The mover's dots that can occupy that cell.
   * @param onlyTrapped When set, an own dot does not count as blocking.
   */
  static getBlankPointUpwards(nextNode: Node, storageItems: Node[], onlyTrapped = false): boolean {
    const ownNodeNext = onlyTrapped ? undefined : storageItems.find((node: Node) => 
      node.x - nextNode.x === 0 &&
      node.y - nextNode.y === 1
    );

    const trappedNodeNext = CoordinateService.getTrappedByCoordinates({x: nextNode.x, y: nextNode.y + 1} as Node);

    return trappedNodeNext || ownNodeNext ? true : false;
  }

  /**
   * Reports whether the cell one step right is occupied or trapped.
   * @param nextNode The dot the walk would leave.
   * @param storageItems The mover's dots that can occupy that cell.
   * @param onlyTrapped When set, an own dot does not count as blocking.
   */
  static getBlankPointRightwards(nextNode: Node, storageItems: Node[], onlyTrapped = false): boolean {
    const ownNodeNext = onlyTrapped ? undefined : storageItems.find((node: Node) => 
      node.x - nextNode.x === 1 &&
      node.y - nextNode.y === 0
    );

    const trappedNodeNext = CoordinateService.getTrappedByCoordinates({x: nextNode.x + 1, y: nextNode.y} as Node);

    return trappedNodeNext || ownNodeNext ? true : false;      
  }

  /**
   * Reports whether the cell one step down is occupied or trapped.
   * @param nextNode The dot the walk would leave.
   * @param storageItems The mover's dots that can occupy that cell.
   * @param onlyTrapped When set, an own dot does not count as blocking.
   */
  static getBlankPointBottomwards(nextNode: Node, storageItems: Node[], onlyTrapped = false): boolean {
    const ownNodeNext = onlyTrapped ? undefined : storageItems.find((node: Node) => 
      nextNode.x - node.x === 0 &&
      nextNode.y - node.y === 1
    );

    const trappedNodeNext = CoordinateService.getTrappedByCoordinates({x: nextNode.x, y: nextNode.y - 1} as Node);

    return trappedNodeNext || ownNodeNext ? true : false;
  }
}