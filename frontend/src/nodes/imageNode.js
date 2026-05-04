import { BaseNode } from "./baseNode";

export const ImageNode = ({ id }) => {
  const nodeConfig = {
    title: "Image Display",
    inputs: [{ id: "url" }],
    outputs: [{ id: "image" }],
  };

  return (
    <BaseNode id={id} config={nodeConfig}>
      <div className="node-field" style={{ textAlign: "center" }}>
        <div
          style={{
            width: "100%",
            height: "60px",
            backgroundColor: "#333",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: "4px",
            border: "1px dashed #666",
          }}
        >
          <span style={{ color: "#888", fontSize: "12px" }}>Image Preview</span>
        </div>
      </div>
    </BaseNode>
  );
};
