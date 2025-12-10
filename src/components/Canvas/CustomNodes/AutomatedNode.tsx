import React from "react";
import { Handle, NodeProps, Position } from "reactflow";
import type { AutomatedNodeData } from "../../../types/workflow";

export default function AutomatedNode({ data }: NodeProps<AutomatedNodeData>) {
  return (
    <div className="flow-node-card">
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <div className="flow-node-header">
        <div>
          <div className="flow-node-type">Automated</div>
          <div className="flow-node-title">{data.label || "Automated Step"}</div>
        </div>
        <span className="badge">{data.actionId || "Choose action"}</span>
      </div>
      <div className="flow-node-body">
        <div>Params: {Object.keys(data.params || {}).length}</div>
      </div>
    </div>
  );
}
