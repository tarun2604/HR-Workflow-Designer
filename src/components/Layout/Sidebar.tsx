import React from "react";
import { NODE_KIND_KEY } from "../Canvas/WorkflowCanvas";
import type { NodeKind } from "../../types/workflow";

const NODE_TYPES: { kind: NodeKind; label: string; hint: string }[] = [
  { kind: "start", label: "Start", hint: "Entry point" },
  { kind: "task", label: "Task", hint: "Human task" },
  { kind: "approval", label: "Approval", hint: "Manager / HR approval" },
  { kind: "automated", label: "Automated", hint: "System step" },
  { kind: "end", label: "End", hint: "Workflow complete" }
];

function Sidebar() {
  const handleDragStart = (event: React.DragEvent, kind: NodeKind) => {
    event.dataTransfer.setData(NODE_KIND_KEY, kind);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <h2>Palette</h2>
        {NODE_TYPES.map((n) => (
          <div
            key={n.kind}
            className="node-pill"
            draggable
            onDragStart={(event) => handleDragStart(event, n.kind)}
          >
            <span>{n.label}</span>
            <small>{n.hint}</small>
          </div>
        ))}
      </div>
    </aside>
  );
}

export default Sidebar;
