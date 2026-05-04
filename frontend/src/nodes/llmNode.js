import { BaseNode } from './baseNode';

export const LLMNode = ({ id }) => {
  const nodeConfig = {
    title: 'LLM',
    inputs: [{ id: 'system' }, { id: 'prompt' }],
    outputs: [{ id: 'response' }]
  };

  return (
    <BaseNode id={id} config={nodeConfig}>
      <div className="node-field">
        <label>Model Configuration</label>
        <span style={{ fontSize: '11px', color: '#94a3b8', display: 'block', marginTop: '4px' }}>
          Connect system prompt and user query to generate a response.
        </span>
      </div>
    </BaseNode>
  );
}
