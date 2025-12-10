import React from "react";
import type { ApprovalNodeData } from "../../types/workflow";

interface Props {
  data: ApprovalNodeData;
  onChange: (data: Partial<ApprovalNodeData>) => void;
}

export default function ApprovalForm({ data, onChange }: Props) {
  return (
    <>
      <div className="form-row">
        <label>Title</label>
        <input
          value={data.label}
          onChange={(e) => onChange({ label: e.target.value })}
          placeholder="Manager approval"
        />
      </div>
      <div className="form-row">
        <label>Approver role</label>
        <select
          value={data.approverRole}
          onChange={(e) => onChange({ approverRole: e.target.value })}
        >
          <option value="Manager">Manager</option>
          <option value="HRBP">HRBP</option>
          <option value="Director">Director</option>
          <option value="Finance">Finance</option>
        </select>
      </div>
      <div className="form-row">
        <label>Auto-approve threshold</label>
        <input
          type="number"
          value={data.autoApproveThreshold ?? 0}
          onChange={(e) => onChange({ autoApproveThreshold: Number(e.target.value) })}
        />
      </div>
    </>
  );
}
