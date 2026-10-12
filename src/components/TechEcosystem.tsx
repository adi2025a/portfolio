import React, { useState } from 'react';
import { techEcosystem } from '../data';

export const TechEcosystem: React.FC = () => {
  const [activeNode, setActiveNode] = useState<string | null>(null);

  const size = 500;
  const center = size / 2;
  // Scale down distances slightly to fit comfortably within 500x500
  const maxDistance = Math.max(...techEcosystem.nodes.map((n) => n.distance), 220);
  const scale = 190 / maxDistance;

  return (
    <div className="ecosystem-container">
      <div className="ecosystem-header">
        <span className="mono-tag">DYNAMIC RADAR MAP</span>
        <h4 className="ecosystem-title">Core Architecture & Tech Stack</h4>
        <p className="ecosystem-desc">
          Interactive constellation representing core engineering stack centered around {techEcosystem.center}.
        </p>
      </div>

      <div className="ecosystem-radar-wrap">
        <svg
          viewBox={`0 0 ${size} ${size}`}
          className="ecosystem-svg"
          aria-label="Technology ecosystem orbital chart"
        >
          {/* Orbital background rings */}
          <circle cx={center} cy={center} r={70} className="orbit-ring orbit-ring-inner" />
          <circle cx={center} cy={center} r={130} className="orbit-ring orbit-ring-mid" />
          <circle cx={center} cy={center} r={190} className="orbit-ring orbit-ring-outer" />

          {/* Crosshair guide lines */}
          <line
            x1={center}
            y1={25}
            x2={center}
            y2={size - 25}
            className="orbit-guide-line"
          />
          <line
            x1={25}
            y1={center}
            x2={size - 25}
            y2={center}
            className="orbit-guide-line"
          />

          {/* Connection rays from center to nodes */}
          {techEcosystem.nodes.map((node) => {
            const rad = (node.angle * Math.PI) / 180;
            const r = node.distance * scale;
            const x = center + r * Math.cos(rad);
            const y = center + r * Math.sin(rad);
            const isHovered = activeNode === node.id;

            return (
              <line
                key={`line-${node.id}`}
                x1={center}
                y1={center}
                x2={x}
                y2={y}
                className={`node-ray ${isHovered ? 'node-ray-active' : ''}`}
              />
            );
          })}

          {/* Center Hub */}
          <g className="center-hub">
            <circle cx={center} cy={center} r={36} className="center-hub-glow" />
            <circle cx={center} cy={center} r={28} className="center-hub-circle" />
            <text
              x={center}
              y={center - 3}
              textAnchor="middle"
              className="center-hub-text-title"
            >
              CORE
            </text>
            <text
              x={center}
              y={center + 11}
              textAnchor="middle"
              className="center-hub-text-sub"
            >
              SYSTEM
            </text>
          </g>

          {/* Satellite nodes */}
          {techEcosystem.nodes.map((node) => {
            const rad = (node.angle * Math.PI) / 180;
            const r = node.distance * scale;
            const x = center + r * Math.cos(rad);
            const y = center + r * Math.sin(rad);
            const isHovered = activeNode === node.id;

            return (
              <g
                key={node.id}
                className={`orbit-node ${isHovered ? 'orbit-node-active' : ''}`}
                onMouseEnter={() => setActiveNode(node.id)}
                onMouseLeave={() => setActiveNode(null)}
                tabIndex={0}
                role="button"
                aria-label={`Technology node: ${node.label}`}
                onFocus={() => setActiveNode(node.id)}
                onBlur={() => setActiveNode(null)}
              >
                <circle cx={x} cy={y} r={isHovered ? 20 : 16} className="node-bg" />
                <circle cx={x} cy={y} r={isHovered ? 6 : 4} className="node-core" />
                
                {/* Node Label */}
                <text
                  x={x}
                  y={y + (rad > Math.PI ? -22 : 28)}
                  textAnchor="middle"
                  className={`node-label ${isHovered ? 'node-label-active' : ''}`}
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Selected node status banner */}
        <div className="ecosystem-status-pill">
          {activeNode ? (
            <span>
              Active node: <strong>{techEcosystem.nodes.find((n) => n.id === activeNode)?.label}</strong> (
              {techEcosystem.nodes.find((n) => n.id === activeNode)?.angle}° orbit)
            </span>
          ) : (
            <span>Hover or tap any constellation node to inspect parameters</span>
          )}
        </div>
      </div>

      {/* Quick responsive pills list for all devices */}
      <div className="ecosystem-pills">
        {techEcosystem.nodes.map((node) => (
          <button
            type="button"
            key={node.id}
            className={`ecosystem-pill-btn ${activeNode === node.id ? 'active' : ''}`}
            onMouseEnter={() => setActiveNode(node.id)}
            onMouseLeave={() => setActiveNode(null)}
            onClick={() => setActiveNode(activeNode === node.id ? null : node.id)}
          >
            <span className="pill-dot" />
            {node.label}
          </button>
        ))}
      </div>
    </div>
  );
};
