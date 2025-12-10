import React from "react";
import { Handle, NodeProps, Position } from "reactflow";
import type { StartNodeData } from "../../../types/workflow";

export default function StartNode({ data }: NodeProps<StartNodeData>) {
  return (
    <div className="flow-node-card">
      <Handle type="source" position={Position.Right} />
      <div className="flow-node-header">
        <div>
          <div className="flow-node-type">Start</div>
          <div className="flow-node-title">{data.label || "Start"}</div>
        </div>
        <span className="badge">ENTRY</span>
      </div>
      <div className="flow-node-body">
        <span>Metadata keys: {Object.keys(data.metadata || {}).length}</span>
      </div>
    </div>
  );
}
