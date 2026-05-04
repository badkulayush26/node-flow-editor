import { useState, useRef, useEffect } from "react";
import { BaseNode } from "./baseNode";

const NODE_WIDTH_MIN = 240;
const NODE_WIDTH_MAX = 560;
const NODE_WIDTH_CHROME = 64;

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || "{{input}}");
  const [variables, setVariables] = useState([]);
  const [nodeWidth, setNodeWidth] = useState(NODE_WIDTH_MIN);
  const textareaRef = useRef(null);

  useEffect(() => {
    const handler = setTimeout(() => {
      const regex = /\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g;
      const matches = new Set();
      let match;
      while ((match = regex.exec(currText)) !== null) {
        matches.add(match[1]);
      }
      setVariables(Array.from(matches));
    }, 300);

    return () => clearTimeout(handler);
  }, [currText]);

  useEffect(() => {
    const ta = textareaRef.current;
    if (!ta) return;
    ta.style.width = "1px";
    const contentWidth = ta.scrollWidth;
    ta.style.width = "100%";
    ta.style.height = "auto";
    ta.style.height = `${ta.scrollHeight}px`;
    setNodeWidth(
      Math.min(
        NODE_WIDTH_MAX,
        Math.max(NODE_WIDTH_MIN, contentWidth + NODE_WIDTH_CHROME),
      ),
    );
  }, [currText, variables]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  const nodeConfig = {
    title: "Text",
    inputs: variables.map((v) => ({ id: v })),
    outputs: [{ id: "output" }],
  };

  return (
    <BaseNode
      id={id}
      config={nodeConfig}
      rootClassName="custom-node--text"
      rootStyle={{ width: nodeWidth }}
    >
      <div className="node-field">
        <label>Text:</label>
        <textarea
          ref={textareaRef}
          value={currText}
          onChange={handleTextChange}
          className="nodrag"
          style={{
            width: "100%",
            resize: "none",
            overflow: "hidden",
            minHeight: "40px",
            boxSizing: "border-box",
          }}
        />
      </div>
    </BaseNode>
  );
};
