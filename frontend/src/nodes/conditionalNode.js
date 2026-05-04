import { BaseNode } from "./baseNode";

export const ConditionalNode = ({ id }) => {
  const nodeConfig = {
    title: "If/Else",
    inputs: [{ id: "input" }],
    outputs: [{ id: "true" }, { id: "false" }],
  };

  return (
    <BaseNode id={id} config={nodeConfig}>
      <div className="node-field">
        <label>Condition:</label>
        <input
          type="text"
          placeholder="e.g. x > 5"
          className="nodrag"
          style={{ width: "100%", boxSizing: "border-box" }}
        />
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: "10px",
          marginTop: "5px",
        }}
      >
        <span></span>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-end",
          }}
        >
          <span style={{ marginBottom: "10px" }}>True</span>
          <span>False</span>
        </div>
      </div>
    </BaseNode>
  );
};
