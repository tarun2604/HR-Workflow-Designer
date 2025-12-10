import React, { useState } from "react";
import type { StartNodeData } from "../../types/workflow";

interface Props {
  data: StartNodeData;
  onChange: (data: Partial<StartNodeData>) => void;
}

export default function StartForm({ data, onChange }: Props) {
  const [metaKey, setMetaKey] = useState("");
  const [metaValue, setMetaValue] = useState("");

  const addMeta = () => {
    if (!metaKey) return;
    onChange({
      metadata: {
        ...data.metadata,
        [metaKey]: metaValue
      }
    });
    setMetaKey("");
    setMetaValue("");
  };

  const removeMeta = (key: string) => {
    const clone = { ...data.metadata };
    delete clone[key];
    onChange({ metadata: clone });
  };

  return (
    <>
      <div className="form-row">
        <label>Start title</label>
        <input
          value={data.label}
          onChange={(e) => onChange({ label: e.target.value })}
          placeholder="e.g. New hire onboarding"
        />
      </div>

      <div className="form-row">
        <label>Metadata</label>
        <div style={{ display: "flex", gap: "0.25rem", marginBottom: "0.25rem" }}>
          <input
            value={metaKey}
            onChange={(e) => setMetaKey(e.target.value)}
            placeholder="key"
            style={{ flex: 1 }}
          />
          <input
            value={metaValue}
            onChange={(e) => setMetaValue(e.target.value)}
            placeholder="value"
            style={{ flex: 1 }}
          />
          <button type="button" className="small-button" onClick={addMeta}>
            Add
          </button>
        </div>
        <div>
          {Object.entries(data.metadata || {}).map(([k, v]) => (
            <div key={k} className="chip">
              <span>
                {k}: {v}
              </span>
              <button
                type="button"
                className="small-button"
                style={{ marginLeft: "0.25rem", padding: "0 0.35rem" }}
                onClick={() => removeMeta(k)}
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
