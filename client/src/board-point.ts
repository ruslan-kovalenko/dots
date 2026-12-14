export interface GridPoint {
  offsetX: number;
  offsetY: number;
  x: number;
  y: number;
}

/**
 * Converts a mouse offset on the displayed canvas into the bitmap used for drawing.
 * @param offsetX The horizontal mouse offset on the displayed canvas.
 * @param offsetY The vertical mouse offset on the displayed canvas.
 * @param canvasWidth The bitmap width.
 * @param canvasHeight The bitmap height.
 * @param clientWidth The displayed width.
 * @param clientHeight The displayed height.
 */
export function eventToBitmap(
  offsetX: number,
  offsetY: number,
  canvasWidth: number,
  canvasHeight: number,
  clientWidth: number,
  clientHeight: number
): { x: number; y: number } {
  return {
    x: offsetX * (canvasWidth / clientWidth),
    y: offsetY * (canvasHeight / clientHeight),
  };
}

/**
 * Finds the intersection within a short snap distance of a bitmap point.
 * @param bitmapX The horizontal bitmap position.
 * @param bitmapY The vertical bitmap position.
 * @param coordinates The intersections that can receive a dot.
 */
export function nearestIntersection(bitmapX: number, bitmapY: number, coordinates: GridPoint[]): GridPoint | undefined {
  const deviation = 15;
  return coordinates.find(
    (coordinate) =>
      Math.abs(coordinate.offsetX - bitmapX) <= deviation && Math.abs(coordinate.offsetY - bitmapY) <= deviation
  );
}
