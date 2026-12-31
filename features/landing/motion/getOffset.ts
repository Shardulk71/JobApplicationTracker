/** Where an element sits inside a container, ignoring any movement in progress. */
export function getOffset(element: HTMLElement, container: HTMLElement) {
  let x = 0;
  let y = 0;
  for (let node: Element | null = element; node instanceof HTMLElement && node !== container; node = node.offsetParent) {
    x += node.offsetLeft;
    y += node.offsetTop;
  }
  return { x, y, width: element.offsetWidth, height: element.offsetHeight };
}
