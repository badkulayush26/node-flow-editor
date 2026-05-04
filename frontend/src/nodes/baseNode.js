// baseNode.js

import React from "react";
import { Handle, Position } from "reactflow";

export const BaseNode = ({
  id,
  config,
  children,
  rootClassName,
  rootStyle,
}) => {
  const inputs = config?.inputs || [];
  const outputs = config?.outputs || [];
  const rootClass = ["custom-node", rootClassName].filter(Boolean).join(" ");

  return (
    <div className={rootClass} style={rootStyle}>
      {inputs.map((input, index) => {
        const topPos = `${((index + 1) * 100) / (inputs.length + 1)}%`;
        return (
          <div key={`${id}-${input.id}-target-container`}>
            <Handle
              type={input.type || "target"}
              position={input.position || Position.Left}
              id={`${id}-${input.id}`}
              style={{ top: topPos, ...input.style }}
            />
            {input.id !== "value" && (
              <span
                style={{
                  position: "absolute",
                  left: "-12px",
                  top: `calc(${topPos} - 6px)`,
                  fontSize: "10px",
                  color: "#cbd5e1",
                  pointerEvents: "none",
                  transform: "translateX(-100%)",
                }}
              >
                {input.id}
              </span>
            )}
          </div>
        );
      })}

      {/* Output Handles (Sources) */}
      {outputs.map((output, index) => {
        const topPos = `${((index + 1) * 100) / (outputs.length + 1)}%`;
        return (
          <div key={`${id}-${output.id}-source-container`}>
            <Handle
              type={output.type || "source"}
              position={output.position || Position.Right}
              id={`${id}-${output.id}`}
              style={{ top: topPos, ...output.style }}
            />
            {/* Show label if there are multiple outputs or if it's explicitly named and not just 'value' / 'output' / 'response' */}
            {!["value", "output", "response", "image"].includes(output.id) && (
              <span
                style={{
                  position: "absolute",
                  right: "-12px",
                  top: `calc(${topPos} - 6px)`,
                  fontSize: "10px",
                  color: "#cbd5e1",
                  pointerEvents: "none",
                  transform: "translateX(100%)",
                }}
              >
                {output.id}
              </span>
            )}
          </div>
        );
      })}

      <div className="node-header">
        <span>{config.title}</span>
      </div>
      <div className="node-content">{children}</div>
    </div>
  );
};
