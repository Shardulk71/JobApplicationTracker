import { getOffset } from "../motion/getOffset";

type Point = { x: number; y: number };

/** A smooth curve, as an SVG path. Vertical curves leave and arrive from above and below. */
function getCurve(from: Point, to: Point, isVertical: boolean) {
  const middle = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
  const [first, second] = isVertical
    ? [`${from.x} ${middle.y}`, `${to.x} ${middle.y}`]
    : [`${middle.x} ${from.y}`, `${middle.x} ${to.y}`];
  return `M${from.x} ${from.y}C${first} ${second} ${to.x} ${to.y}`;
}

/** Draws the wires from each email to the AI, and from the AI to what each email updates. */
export function layOutWires(container: HTMLElement) {
  const orb = getOffset(container.querySelector<HTMLElement>("[data-orb]")!, container);
  const center = { x: orb.x + orb.width / 2, y: orb.y + orb.height / 2 };
  const emails = [...container.querySelectorAll<HTMLElement>("[data-email]")].map((email) => getOffset(email, container));
  const updates = [...container.querySelectorAll<HTMLElement>("[data-update]")].map((update) => getOffset(update, container));
  // On phones the emails are above the AI instead of beside it.
  const isVertical = emails[0].x + emails[0].width > center.x;
  // Spreads the vertical wires out, so they do not lie on top of each other.
  const across = (box: { x: number; width: number }, index: number) => box.x + box.width * (0.25 + index * 0.25);

  container.querySelectorAll<SVGPathElement>("[data-wire]").forEach((wire) => {
    const index = Number(wire.dataset.index);
    const isIn = wire.dataset.wire === "in";
    const box = isIn ? emails[index] : updates[index];
    if (!box.width) return wire.setAttribute("d", "");

    const edge = isVertical
      ? { x: across(box, index), y: isIn ? box.y + box.height : box.y }
      : { x: isIn ? box.x + box.width : box.x, y: box.y + box.height / 2 };
    wire.setAttribute("d", isIn ? getCurve(edge, center, isVertical) : getCurve(center, edge, isVertical));
  });
}

/** Moves a dot along a wire and lights up the piece behind it. Returns false when it is not on the wire. */
export function moveAlongWire(dot: HTMLElement, wire: SVGPathElement, progress: number) {
  const isOnWire = progress > 0 && progress < 1 && wire.getAttribute("d") !== "";
  wire.style.opacity = isOnWire ? "1" : "0";
  if (!isOnWire) return false;

  wire.style.strokeDasharray = `${Math.min(0.3, progress)} 2`;
  wire.style.strokeDashoffset = `${-Math.max(0, progress - 0.3)}`;
  const { x, y } = wire.getPointAtLength(wire.getTotalLength() * progress);
  dot.style.transform = `translate(${x}px, ${y}px)`;
  return true;
}
