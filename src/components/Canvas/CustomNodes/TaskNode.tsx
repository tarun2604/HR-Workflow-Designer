import React from "react";
import { Handle, NodeProps, Position } from "reactflow";
import type { TaskNodeData } from "../../../types/workflow";

export default function TaskNode({ data }: NodeProps<TaskNodeData>) {
  return (
    <div className="flow-node-card">
      <Handle type="target" position={Position.Left} />
      <Handle type="source" position={Position.Right} />
      <div className="flow-node-header">
        <div>
          <div className="flow-node-type">Task</div>
          <div className="flow-node-title">{data.label || "Task"}</div>
        </div>
        <span className="badge">{data.assignee || "Unassigned"}</span>
      </div>
      <div className="flow-node-body">
        {data.description && <div>{data.description}</div>}
        {data.dueDate && <div>Due: {data.dueDate}</div>}
      </div>
    </div>
  );
}
