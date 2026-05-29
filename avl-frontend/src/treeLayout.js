// Computes (x, y) pixel positions for each node using a simple level-based layout.
// Returns a flat map: value -> { x, y, node }

const NODE_RADIUS = 22;
const H_GAP = 52;   // minimum horizontal gap between sibling subtrees
const V_GAP = 70;   // vertical distance between levels

function subtreeWidth(node) {
  if (!node) return 0;
  const lw = subtreeWidth(node.left);
  const rw = subtreeWidth(node.right);
  if (lw === 0 && rw === 0) return NODE_RADIUS * 2;
  return lw + H_GAP + rw;
}

function assignPositions(node, cx, cy, positions) {
  if (!node) return;
  positions[node.value] = { x: cx, y: cy };
  const lw = subtreeWidth(node.left);
  const rw = subtreeWidth(node.right);
  if (node.left) {
    const lcx = cx - (rw > 0 ? H_GAP / 2 + rw / 2 : H_GAP / 2 + NODE_RADIUS);
    assignPositions(node.left, lcx, cy + V_GAP, positions);
  }
  if (node.right) {
    const rcx = cx + (lw > 0 ? H_GAP / 2 + lw / 2 : H_GAP / 2 + NODE_RADIUS);
    assignPositions(node.right, rcx, cy + V_GAP, positions);
  }
}

export function computeLayout(root) {
  const positions = {};
  if (!root) return positions;
  const totalWidth = subtreeWidth(root);
  assignPositions(root, totalWidth / 2 + NODE_RADIUS, NODE_RADIUS + 10, positions);
  return positions;
}

export function collectEdges(node, positions, edges = []) {
  if (!node) return edges;
  if (node.left) {
    edges.push({ from: positions[node.value], to: positions[node.left.value] });
    collectEdges(node.left, positions, edges);
  }
  if (node.right) {
    edges.push({ from: positions[node.value], to: positions[node.right.value] });
    collectEdges(node.right, positions, edges);
  }
  return edges;
}

export function collectNodes(node, result = []) {
  if (!node) return result;
  result.push(node);
  collectNodes(node.left, result);
  collectNodes(node.right, result);
  return result;
}

export function svgDimensions(positions) {
  const xs = Object.values(positions).map((p) => p.x);
  const ys = Object.values(positions).map((p) => p.y);
  if (xs.length === 0) return { width: 400, height: 200 };
  return {
    width: Math.max(...xs) + NODE_RADIUS + 20,
    height: Math.max(...ys) + NODE_RADIUS + 20,
  };
}

export { NODE_RADIUS };
