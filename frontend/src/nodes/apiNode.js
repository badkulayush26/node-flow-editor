import { useState } from "react";
import { BaseNode } from "./baseNode";

export const APINode = ({ id }) => {
  const [method, setMethod] = useState("GET");

  const nodeConfig = {
    title: "API Call",
    inputs: [{ id: "url" }, { id: "body" }],
    outputs: [{ id: "response" }],
  };

  return (
    <BaseNode id={id} config={nodeConfig}>
      <div className="node-field">
        <label>Method:</label>
        <select value={method} onChange={(e) => setMethod(e.target.value)}>
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="DELETE">DELETE</option>
        </select>
      </div>
    </BaseNode>
  );
};
