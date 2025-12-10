import React, { useEffect, useState } from "react";
import type {
  ApprovalNodeData,
  AutomatedNodeData,
  EndNodeData,
  StartNodeData,
  TaskNodeData,
  WorkflowNode
} from "../../types/workflow";
import StartForm from "../Forms/StartForm";
import TaskForm from "../Forms/TaskForm";
import ApprovalForm from "../Forms/ApprovalForm";
import AutomatedForm from "../Forms/AutomatedForm";
import EndForm from "../Forms/EndForm";

interface Props {
  node: WorkflowNode | null;
  updateNode: (id: string, data: any) => void;
  deleteNode: (id: string) => void;
}

export default function NodeDetailsPanel({ node, updateNode, deleteNode }: Props) {
  const [localNode, setLocalNode] = useState<WorkflowNode | null>(node);

  useEffect(() => {
    setLocalNode(node);
  }, [node]);

  if (!localNode) {
    return (
      <section className="form-panel">
        <h2>No node selected</h2>
        <p style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
          Click on any node in the canvas to configure it. Start by dragging a Task or Approval node
          from the left palette.
        </p>
      </section>
    );
  }

  const onChange = (data: any) => {
    updateNode(localNode.id, data);
  };

  const onDelete = () => {
    deleteNode(localNode.id);
  };

  const data = localNode.data;

  return (
    <section className="form-panel">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>Configure Node</h2>
        <button className="small-button" onClick={onDelete}>
          Delete
        </button>
      </div>
      {data.kind === "start" && (
        <StartForm data={data as StartNodeData} onChange={onChange} key={localNode.id} />
      )}
      {data.kind === "task" && (
        <TaskForm data={data as TaskNodeData} onChange={onChange} key={localNode.id} />
      )}
      {data.kind === "approval" && (
        <ApprovalForm data={data as ApprovalNodeData} onChange={onChange} key={localNode.id} />
      )}
      {data.kind === "automated" && (
        <AutomatedForm data={data as AutomatedNodeData} onChange={onChange} key={localNode.id} />
      )}
      {data.kind === "end" && (
        <EndForm data={data as EndNodeData} onChange={onChange} key={localNode.id} />
      )}
    </section>
  );
}
