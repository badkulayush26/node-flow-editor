import { useState } from "react";
import { BaseNode } from "./baseNode";

export const OutputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(
    data?.outputName || id.replace("customOutput-", "output_"),
  );
  const [outputType, setOutputType] = useState(data.outputType || "Text");

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
  };

  const handleTypeChange = (e) => {
    setOutputType(e.target.value);
  };

  const nodeConfig = {
    title: "Output",
    inputs: [{ id: "value" }],
  };

  return (
    <BaseNode id={id} config={nodeConfig}>
      <div className="node-field">
        <label>Name:</label>
        <input type="text" value={currName} onChange={handleNameChange} />
      </div>
      <div className="node-field">
        <label>Type:</label>
        <select value={outputType} onChange={handleTypeChange}>
          <option value="Text">Text</option>
          <option value="File">Image</option>
        </select>
      </div>
    </BaseNode>
  );
};
