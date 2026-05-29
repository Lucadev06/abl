import { useMemo } from 'react';
import { computeLayout, collectEdges, collectNodes, svgDimensions, NODE_RADIUS } from './treeLayout';

const COLORS = {
  default:    { fill: '#1e293b', stroke: '#60a5fa' },
  highlighted:{ fill: '#2563eb', stroke: '#93c5fd' },
  rotation:   { fill: '#7c3aed', stroke: '#c4b5fd' },
  found:      { fill: '#065f46', stroke: '#34d399' },
  notFound:   { fill: '#7f1d1d', stroke: '#fca5a5' },
};

function nodeColor(value, highlightedSet, rotationSet) {
  if (rotationSet.has(value))   return COLORS.rotation;
  if (highlightedSet.has(value)) return COLORS.highlighted;
  return COLORS.default;
}

export default function TreeSVG({ root, highlighted, rotations }) {
  const highlightedSet = useMemo(() => new Set(highlighted), [highlighted]);
  const rotationSet    = useMemo(() => new Set(rotations),   [rotations]);

  const positions = useMemo(() => computeLayout(root), [root]);
  const edges     = useMemo(() => collectEdges(root, positions), [root, positions]);
  const nodes     = useMemo(() => collectNodes(root), [root]);
  const { width, height } = useMemo(() => svgDimensions(positions), [positions]);

  if (!root) {
    return (
      <div className="empty-tree">
        <span>Tree is empty — insert some values to get started</span>
      </div>
    );
  }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className="tree-svg"
    >
      {/* edges */}
      {edges.map((e, i) => (
        <line
          key={i}
          x1={e.from.x} y1={e.from.y}
          x2={e.to.x}   y2={e.to.y}
          stroke="#334155"
          strokeWidth={2}
        />
      ))}

      {/* nodes */}
      {nodes.map((node) => {
        const pos = positions[node.value];
        if (!pos) return null;
        const { fill, stroke } = nodeColor(node.value, highlightedSet, rotationSet);
        const isActive = highlightedSet.has(node.value) || rotationSet.has(node.value);
        return (
          <g key={node.value} className={isActive ? 'node-active' : ''}>
            <circle
              cx={pos.x}
              cy={pos.y}
              r={NODE_RADIUS}
              fill={fill}
              stroke={stroke}
              strokeWidth={isActive ? 3 : 2}
              style={{ transition: 'fill 0.25s, stroke 0.25s' }}
            />
            <text
              x={pos.x}
              y={pos.y}
              textAnchor="middle"
              dominantBaseline="central"
              fill="#f1f5f9"
              fontSize={13}
              fontWeight="600"
              fontFamily="monospace"
            >
              {node.value}
            </text>
            {/* height badge */}
            <text
              x={pos.x + NODE_RADIUS - 4}
              y={pos.y - NODE_RADIUS + 4}
              textAnchor="middle"
              dominantBaseline="central"
              fill={stroke}
              fontSize={9}
              fontFamily="monospace"
            >
              h{node.height}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
