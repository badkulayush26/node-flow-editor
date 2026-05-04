import { BaseNode } from "./baseNode";

export const NoteNode = ({ id }) => {
  const nodeConfig = {
    title: "Note",
    inputs: [],
    outputs: [],
  };

  return (
    <BaseNode id={id} config={nodeConfig}>
      <div className="node-field" style={{ minHeight: "60px" }}>
        <textarea
          placeholder="Type notes here..."
          className="nodrag"
          style={{
            width: "100%",
            minHeight: "50px",
            resize: "vertical",
            boxSizing: "border-box",
          }}
        />
      </div>
    </BaseNode>
  );
};
