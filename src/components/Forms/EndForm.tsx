import React from "react";
import type { EndNodeData } from "../../types/workflow";

interface Props {
  data: EndNodeData;
  onChange: (data: Partial<EndNodeData>) => void;
}

export default function EndForm({ data, onChange }: Props) {
  return (
    <>
      <div className="form-row">
        <label>End message</label>
        <textarea
          value={data.message}
          onChange={(e) => onChange({ message: e.target.value })}
          placeholder="Workflow complete summary."
        />
      </div>
      <div className="form-row toggle-row">
        <input
          id="summary-flag"
          type="checkbox"
          checked={data.summary}
          onChange={(e) => onChange({ summary: e.target.checked })}
        />
        <label htmlFor="summary-flag">Generate summary for this workflow</label>
      </div>
    </>
  );
}
