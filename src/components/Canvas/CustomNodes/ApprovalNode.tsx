import React from "react";
import { Handle, NodeProps, Position } from "reactflow";
import type { ApprovalNodeData } from "../../../types/workflow";

export default function ApprovalNode({ data }: NodeProps<ApprovalNodeData>) {
  return (
    <div className="flow-node-card">
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <div className="flow-node-header">
        <div>
          <div className="flow-node-type">Approval</div>
          <div className="flow-node-title">{data.label || "Approval"}</div>
        </div>
        <span className="badge">{data.approverRole}</span>
      </div>
      <div className="flow-node-body">
        <div>Auto-approve ≥ {data.autoApproveThreshold ?? 0}</div>
      </div>
    </div>
  );
}
