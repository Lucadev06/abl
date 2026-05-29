// Pure JS AVL tree — all operations return a new root (immutable style)

function h(n) { return n ? n.height : 0; }
function node(value) { return { value, height: 1, left: null, right: null }; }
function withHeight(n) { return { ...n, height: 1 + Math.max(h(n.left), h(n.right)) }; }
function bf(n) { return n ? h(n.left) - h(n.right) : 0; }

function rotateRight(y, rots) {
  const x = y.left, T2 = x.right;
  const ny = withHeight({ ...y, left: T2 });
  const nx = withHeight({ ...x, right: ny });
  rots.push(`RIGHT:${y.value}`);
  return nx;
}

function rotateLeft(x, rots) {
  const y = x.right, T2 = y.left;
  const nx = withHeight({ ...x, right: T2 });
  const ny = withHeight({ ...y, left: nx });
  rots.push(`LEFT:${x.value}`);
  return ny;
}

function rebalance(n, rots) {
  const u = withHeight(n);
  const b = bf(u);
  if (b > 1  && bf(u.left)  >= 0) { rots.push(`LL:${u.value}`); return rotateRight(u, rots); }
  if (b > 1  && bf(u.left)  <  0) { rots.push(`LR:${u.value}`); return rotateRight({ ...u, left:  rotateLeft(u.left,  rots) }, rots); }
  if (b < -1 && bf(u.right) <= 0) { rots.push(`RR:${u.value}`); return rotateLeft(u, rots); }
  if (b < -1 && bf(u.right) >  0) { rots.push(`RL:${u.value}`); return rotateLeft({ ...u, right: rotateRight(u.right, rots) }, rots); }
  return u;
}

function _insert(n, value, rots) {
  if (!n) return node(value);
  if (value < n.value) return rebalance({ ...n, left:  _insert(n.left,  value, rots) }, rots);
  if (value > n.value) return rebalance({ ...n, right: _insert(n.right, value, rots) }, rots);
  return n;
}

function _minNode(n) { while (n.left) n = n.left; return n; }

function _delete(n, value, rots) {
  if (!n) return null;
  if (value < n.value) return rebalance({ ...n, left:  _delete(n.left,  value, rots) }, rots);
  if (value > n.value) return rebalance({ ...n, right: _delete(n.right, value, rots) }, rots);
  if (!n.left)  return n.right;
  if (!n.right) return n.left;
  const s = _minNode(n.right);
  return rebalance({ ...n, value: s.value, right: _delete(n.right, s.value, rots) }, rots);
}

// ── public API ────────────────────────────────────────────────────────────────

export function insert(root, value) {
  const rots = [];
  return { root: _insert(root, value, rots), rotations: rots };
}

export function remove(root, value) {
  const rots = [];
  return { root: _delete(root, value, rots), rotations: rots };
}

export function search(root, value) {
  let cur = root;
  while (cur) {
    if (value === cur.value) return true;
    cur = value < cur.value ? cur.left : cur.right;
  }
  return false;
}

export function preorder(root, acc = []) {
  if (!root) return acc;
  acc.push(root.value);
  preorder(root.left, acc);
  preorder(root.right, acc);
  return acc;
}

export function inorder(root, acc = []) {
  if (!root) return acc;
  inorder(root.left, acc);
  acc.push(root.value);
  inorder(root.right, acc);
  return acc;
}

export function postorder(root, acc = []) {
  if (!root) return acc;
  postorder(root.left, acc);
  postorder(root.right, acc);
  acc.push(root.value);
  return acc;
}
