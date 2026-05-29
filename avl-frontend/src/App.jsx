import { useState, useRef, useCallback, useEffect } from 'react';
import TreeSVG from './TreeSVG';
import { insert, remove, search, preorder, inorder, postorder } from './avlTree';
import './App.css';

const TRAVERSAL_DELAY = 320;
const PRELOAD = [50, 30, 70, 20, 40, 60, 80, 10, 25, 65, 90];

function useAnimatedTraversal() {
  const [highlighted, setHighlighted]       = useState([]);
  const [traversalResult, setTraversalResult] = useState([]);
  const [traversalType, setTraversalType]   = useState('');
  const [animating, setAnimating]           = useState(false);
  const cancelRef = useRef(false);

  const animate = useCallback((sequence, type) => {
    cancelRef.current = true;
    setHighlighted([]);
    setTraversalResult(sequence);
    setTraversalType(type);
    setTimeout(() => {
      cancelRef.current = false;
      setAnimating(true);
      sequence.forEach((val, idx) => {
        setTimeout(() => {
          if (cancelRef.current) return;
          setHighlighted((prev) => [...prev, val]);
          if (idx === sequence.length - 1) setAnimating(false);
        }, idx * TRAVERSAL_DELAY);
      });
    }, 50);
  }, []);

  const reset = useCallback(() => {
    cancelRef.current = true;
    setHighlighted([]);
    setTraversalResult([]);
    setTraversalType('');
    setAnimating(false);
  }, []);

  return { highlighted, traversalResult, traversalType, animating, animate, reset };
}

function buildPreloaded() {
  let root = null;
  for (const v of PRELOAD) root = insert(root, v).root;
  return root;
}

export default function App() {
  const [root, setRoot]                   = useState(() => buildPreloaded());
  const [rotations, setRotations]         = useState([]);
  const [rotationLabel, setRotationLabel] = useState('');
  const [inputVal, setInputVal]           = useState('');
  const [deleteVal, setDeleteVal]         = useState('');
  const [searchVal, setSearchVal]         = useState('');
  const [searchMsg, setSearchMsg]         = useState('');
  const [status, setStatus]               = useState('Sample tree loaded — try a traversal or insert your own values');

  const { highlighted, traversalResult, traversalType, animating, animate, reset } =
    useAnimatedTraversal();

  const applyRotations = (rots) => {
    if (!rots?.length) { setRotations([]); setRotationLabel(''); return; }
    const pivots = rots.filter((r) => r.includes(':')).map((r) => parseInt(r.split(':')[1], 10)).filter(Boolean);
    const labels = rots.filter((r) => ['LL','LR','RR','RL'].some((t) => r.startsWith(t)));
    setRotationLabel(labels.join(', '));
    setRotations(pivots);
    setTimeout(() => { setRotations([]); setRotationLabel(''); }, 1400);
  };

  const handleInsert = () => {
    const v = parseInt(inputVal, 10);
    if (isNaN(v)) { setStatus('Enter a valid integer'); return; }
    reset(); setSearchMsg('');
    const { root: newRoot, rotations: rots } = insert(root, v);
    setRoot(newRoot);
    applyRotations(rots);
    setStatus(rots.length ? `Inserted ${v} → AVL rotation: ${rots.join(' ')}` : `Inserted ${v}`);
    setInputVal('');
  };

  const handleDelete = () => {
    const v = parseInt(deleteVal, 10);
    if (isNaN(v)) { setStatus('Enter a valid integer'); return; }
    reset(); setSearchMsg('');
    const { root: newRoot, rotations: rots } = remove(root, v);
    setRoot(newRoot);
    applyRotations(rots);
    setStatus(rots.length ? `Deleted ${v} → AVL rotation: ${rots.join(' ')}` : `Deleted ${v}`);
    setDeleteVal('');
  };

  const handleTraversal = (type) => {
    reset(); setSearchMsg('');
    const seq = type === 'inorder' ? inorder(root) : type === 'postorder' ? postorder(root) : preorder(root);
    setStatus('');
    animate(seq, type);
  };

  const handleSearch = () => {
    const v = parseInt(searchVal, 10);
    if (isNaN(v)) { setStatus('Enter a valid integer'); return; }
    const found = search(root, v);
    setSearchMsg(found ? `Found: ${v}` : `Not found: ${v}`);
    setSearchVal('');
  };

  const handleClear = () => {
    reset();
    setRoot(null);
    setStatus('Tree cleared');
    setSearchMsg('');
    setRotations([]);
    setRotationLabel('');
  };

  const handleReloadDemo = () => {
    reset();
    setRoot(buildPreloaded());
    setStatus('Sample tree reloaded');
    setSearchMsg('');
  };

  const onKey = (e, fn) => { if (e.key === 'Enter') fn(); };

  return (
    <div className="app">
      {/* ── Header ── */}
      <header className="app-header">
        <div className="header-brand">
          <span className="header-icon">⬡</span>
          <div>
            <h1>AVL Tree Visualizer</h1>
            <p className="subtitle">Self-balancing Binary Search Tree — interactive step-by-step</p>
          </div>
        </div>
        <div className="header-badges">
          <span className="badge">React</span>
          <span className="badge">SVG</span>
          <span className="badge">AVL</span>
        </div>
      </header>

      <div className="main-layout">
        {/* ── Sidebar ── */}
        <aside className="controls">

          <div className="ctrl-card">
            <div className="ctrl-label">Insert node</div>
            <div className="input-row">
              <input
                type="number"
                placeholder="e.g. 42"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={(e) => onKey(e, handleInsert)}
              />
              <button className="btn btn-insert" onClick={handleInsert}>+</button>
            </div>
          </div>

          <div className="ctrl-card">
            <div className="ctrl-label">Delete node</div>
            <div className="input-row">
              <input
                type="number"
                placeholder="e.g. 30"
                value={deleteVal}
                onChange={(e) => setDeleteVal(e.target.value)}
                onKeyDown={(e) => onKey(e, handleDelete)}
              />
              <button className="btn btn-delete" onClick={handleDelete}>−</button>
            </div>
          </div>

          <div className="ctrl-card">
            <div className="ctrl-label">Search</div>
            <div className="input-row">
              <input
                type="number"
                placeholder="e.g. 25"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                onKeyDown={(e) => onKey(e, handleSearch)}
              />
              <button className="btn btn-search" onClick={handleSearch}>?</button>
            </div>
            {searchMsg && (
              <div className={`search-badge ${searchMsg.startsWith('Found') ? 'found' : 'not-found'}`}>
                {searchMsg.startsWith('Found') ? '✓' : '✗'} {searchMsg}
              </div>
            )}
          </div>

          <div className="ctrl-card">
            <div className="ctrl-label">Traversal</div>
            <div className="traversal-grid">
              {['preorder','inorder','postorder'].map((t) => (
                <button
                  key={t}
                  className={`btn btn-trav ${traversalType === t ? 'active' : ''}`}
                  onClick={() => handleTraversal(t)}
                  disabled={animating}
                  title={t === 'preorder' ? 'Root → Left → Right' : t === 'inorder' ? 'Left → Root → Right' : 'Left → Right → Root'}
                >
                  {t === 'preorder' ? 'Pre' : t === 'inorder' ? 'In' : 'Post'}
                  <span className="trav-order">
                    {t === 'preorder' ? 'R·L·R' : t === 'inorder' ? 'L·R·R' : 'L·R·R'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="ctrl-card util-row">
            <button className="btn btn-clear" onClick={handleClear}>Clear</button>
            <button className="btn btn-demo" onClick={handleReloadDemo}>Reset demo</button>
          </div>

          <div className="sidebar-legend">
            <div className="legend-row"><span className="dot dot-default"/>Default</div>
            <div className="legend-row"><span className="dot dot-highlight"/>Traversal</div>
            <div className="legend-row"><span className="dot dot-rotation"/>Rotation</div>
          </div>

        </aside>

        {/* ── Tree area ── */}
        <div className="tree-area">

          {rotationLabel && (
            <div className="rotation-toast">
              <span className="rot-icon">↻</span>
              AVL Rotation &nbsp;<strong>{rotationLabel}</strong>
            </div>
          )}

          <div className="tree-canvas">
            <TreeSVG root={root} highlighted={highlighted} rotations={rotations} />
          </div>

          <div className="info-bar">
            {status && <span className="info-status">{status}</span>}
            {traversalResult.length > 0 && (
              <div className="traversal-panel">
                <span className="trav-tag">{traversalType}</span>
                <div className="trav-seq">
                  {traversalResult.map((v, i) => (
                    <span key={i} className={`seq-chip ${highlighted.includes(v) ? 'lit' : ''}`}>
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
