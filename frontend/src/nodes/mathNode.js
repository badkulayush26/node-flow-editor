import { useState } from "react";
import { BaseNode } from "./baseNode";

export const MathNode = ({ id }) => {
  const [operation, setOperation] = useState("Add");

  const nodeConfig = {
    title: "Math",
    inputs: [{ id: "a" }, { id: "b" }],
    outputs: [{ id: "result" }],
  };

  return (
    <BaseNode id={id} config={nodeConfig}>
      <div className="node-field">
        <label>Operation:</label>
        <select
          value={operation}
          onChange={(e) => setOperation(e.target.value)}
        >
          <option value="Add">Add</option>
          <option value="Subtract">Subtract</option>
          <option value="Multiply">Multiply</option>
          <option value="Divide">Divide</option>
        </select>
      </div>
    </BaseNode>
  );
};
