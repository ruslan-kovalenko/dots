import Player from "../players/player";
import Coordinate from "../types/coordinate";
import Node from "../types/node";
import { Point, strictlyInside } from "../geometry";

class CoordinateService {
  static coordinates: Coordinate[] = [];

  /**
   * Marks every intersection strictly inside a loop as out of play for that player.
   * @param polygon The loop vertices, in walk order.
   * @param player The player who closed the loop.
   */
  static markAsTrapped(polygon: Point[], player: Player): void {
    this.coordinates.forEach((coordinate: Coordinate) => {
      if (!strictlyInside(coordinate, polygon)) return;
      coordinate.isTrapped = true;
      coordinate.trappedBy = player;
    });
  }

  /**
   * Returns every intersection that is already inside a captured area.
   */
  static getTrapped(): Coordinate[] {
    return this.coordinates.filter((coordinate: Coordinate) => coordinate.isTrapped);
  }

  /**
   * Finds the trapped intersection at the same grid position as a dot.
   * @param searchNode The grid position to look up.
   */
  static getTrappedByCoordinates(searchNode: Node): Coordinate | undefined {
    return this.getTrapped().find(
      (coordinate: Coordinate) => coordinate.x === searchNode.x && coordinate.y === searchNode.y
    );
  }

  /**
   * Returns the trapped intersections captured by one player.
   * @param player The player who closed those areas.
   */
  static trappedBy(player: Player): Coordinate[] {
    return this.getTrapped().filter(
      (coordinate: Coordinate) => coordinate.trappedBy && coordinate.trappedBy.id === player.id
    );
  }
}

export default CoordinateService;
