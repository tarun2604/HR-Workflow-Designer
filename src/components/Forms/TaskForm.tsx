import React, { useState } from "react";
import type { TaskNodeData } from "../../types/workflow";

interface Props {
  data: TaskNodeData;
  onChange: (data: Partial<TaskNodeData>) => void;
}

export default function TaskForm({ data, onChange }: Props) {
  const [fieldKey, setFieldKey] = useState("");
  const [fieldValue, setFieldValue] = useState("");

  const addField = () => {
    if (!fieldKey) return;
    onChange({
      customFields: {
        ...data.customFields,
        [fieldKey]: fieldValue
      }
    });
    setFieldKey("");
    setFieldValue("");
  };

  const removeField = (key: string) => {
    const clone = { ...data.customFields };
    delete clone[key];
    onChange({ customFields: clone });
  };

  return (
    <>
      <div className="form-row">
        <label>Title *</label>
        <input
          value={data.label}
          onChange={(e) => onChange({ label: e.target.value })}
          placeholder="Collect documents"
        />
      </div>
      <div className="form-row">
        <label>Description</label>
        <textarea
          value={data.description}
          onChange={(e) => onChange({ description: e.target.value })}
          placeholder="Outline what needs to be done in this step."
        />
      </div>
      <div className="form-row">
        <label>Assignee</label>
        <input
          value={data.assignee}
          onChange={(e) => onChange({ assignee: e.target.value })}
          placeholder="e.g. HR Ops"
        />
      </div>
      <div className="form-row">
        <label>Due date</label>
        <input
          type="date"
          value={data.dueDate}
          onChange={(e) => onChange({ dueDate: e.target.value })}
        />
      </div>
      <div className="form-row">
        <label>Custom fields</label>
        <div style={{ display: "flex", gap: "0.25rem", marginBottom: "0.25rem" }}>
          <input
            value={fieldKey}
            onChange={(e) => setFieldKey(e.target.value)}
            placeholder="key"
            style={{ flex: 1 }}
          />
          <input
            value={fieldValue}
            onChange={(e) => setFieldValue(e.target.value)}
            placeholder="value"
            style={{ flex: 1 }}
          />
          <button type="button" className="small-button" onClick={addField}>
            Add
          </button>
        </div>
        <div>
          {Object.entries(data.customFields || {}).map(([k, v]) => (
            <div key={k} className="chip">
              <span>
                {k}: {v}
              </span>
              <button
                type="button"
                className="small-button"
                style={{ marginLeft: "0.25rem", padding: "0 0.35rem" }}
                onClick={() => removeField(k)}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
