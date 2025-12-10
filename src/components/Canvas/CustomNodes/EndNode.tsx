import React from "react";
import { Handle, NodeProps, Position } from "reactflow";
import type { EndNodeData } from "../../../types/workflow";

export default function EndNode({ data }: NodeProps<EndNodeData>) {
  return (
    <div className="flow-node-card">
      <Handle type="target" position={Position.Left} />
      <div className="flow-node-header">
        <div>
          <div className="flow-node-type">End</div>
          <div className="flow-node-title">{data.label || "End"}</div>
        </div>
        {data.summary && <span className="badge">Summary</span>}
      </div>
      <div className="flow-node-body">
        <div>{data.message || "Workflow finished."}</div>
      </div>
    </div>
  );
}
