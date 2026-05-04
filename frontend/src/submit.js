// submit.js
import { useStore } from "./store";
import { shallow } from "zustand/shallow";
import toast from "react-hot-toast";

export const SubmitButton = () => {
  const { nodes, edges } = useStore(
    (state) => ({
      nodes: state.nodes,
      edges: state.edges,
    }),
    shallow,
  );

  const handleSubmit = async () => {
    const pipeline = JSON.stringify({ nodes, edges });
    const formData = new FormData();
    formData.append("pipeline", pipeline);

    try {
      const response = await fetch("http://localhost:8000/pipelines/parse", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (response.ok) {
        toast.success(
          <div>
            <strong>Pipeline Analysis</strong>
            <br />
            Number of Nodes: {data.num_nodes}
            <br />
            Number of Edges: {data.num_edges}
            <br />
            Is a DAG: {data.is_dag ? "Yes" : "No"}
          </div>,
          {
            duration: 5000,
            style: {
              background: "#1e293b",
              color: "#fff",
              border: "1px solid #334155",
            },
          },
        );
      } else {
        toast.error("Failed to parse pipeline.", {
          style: { background: "#1e293b", color: "#fff" },
        });
      }
    } catch (error) {
      console.error(error);
      toast.error("Error communicating with backend.", {
        style: { background: "#1e293b", color: "#fff" },
      });
    }
  };

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
      }}
    >
      <button type="button" onClick={handleSubmit}>
        Submit Pipeline
      </button>
    </div>
  );
};
