import Node from '../types/node';

/**
 * Orders dots by increasing x, and by increasing y when x matches.
 * @param array The dots to order.
 */
function sort(array: Node[]): Node[] {
  return array.sort((a, b) => a.x - b.x || a.y - b.y);
}

export default sort;