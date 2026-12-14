import Node from '../../types/node';
import { GeneralDirection } from '../lookup-direction';
import NextNode from './next-node';

export default interface ISubstrategy {
  /**
   * Lists the legal next dots from the previous step for one direction of the walk.
   * @param prevNeighbor The dot the walk just left.
   * @param storageItems The mover's dots that can form the next step.
   * @param generalDirection Clockwise or counterclockwise progress, when this direction uses it.
   */
  /**
   * Lists the legal next dots from the previous step for one direction of the walk.
   * @param prevNeighbor The dot the walk just left.
   * @param storageItems The mover's dots that can form the next step.
   * @param generalDirection Clockwise or counterclockwise progress, when this direction uses it.
   */
  nextNodeFilterSearch(prevNeighbor: Node, storageItems: Node[], generalDirection?: GeneralDirection): NextNode[];
}
