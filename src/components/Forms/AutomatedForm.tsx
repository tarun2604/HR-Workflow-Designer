import React, { useEffect, useState } from "react";
import type { AutomatedNodeData, AutomationAction } from "../../types/workflow";
import { fetchAutomations } from "../../api/automations";

interface Props {
  data: AutomatedNodeData;
  onChange: (data: Partial<AutomatedNodeData>) => void;
}

export default function AutomatedForm({ data, onChange }: Props) {
  const [actions, setActions] = useState<AutomationAction[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchAutomations()
      .then((res) => {
        if (active) setActions(res);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const selectedAction = actions.find((a) => a.id === data.actionId);

  const handleActionChange = (id: string) => {
    const found = actions.find((a) => a.id === id);
    onChange({
      actionId: id || undefined,
      params: found ? Object.fromEntries(found.params.map((p) => [p, data.params[p] || ""])) : {}
    });
  };

  const handleParamChange = (key: string, value: string) => {
    onChange({
      params: {
        ...data.params,
        [key]: value
      }
    });
  };

  return (
    <>
      <div className="form-row">
        <label>Title</label>
        <input
          value={data.label}
          onChange={(e) => onChange({ label: e.target.value })}
          placeholder="Send welcome email"
        />
      </div>
      <div className="form-row">
        <label>Action</label>
        <select
          value={data.actionId || ""}
          onChange={(e) => handleActionChange(e.target.value)}
          disabled={loading}
        >
          <option value="">Select an action</option>
          {actions.map((a) => (
            <option key={a.id} value={a.id}>
              {a.label}
            </option>
          ))}
        </select>
      </div>
      {selectedAction && (
        <div className="form-row">
          <label>Parameters</label>
          {selectedAction.params.map((p) => (
            <div key={p} className="form-row" style={{ marginBottom: "0.2rem" }}>
              <label>{p}</label>
              <input
                value={data.params[p] || ""}
                onChange={(e) => handleParamChange(p, e.target.value)}
              />
            </div>
          ))}
        </div>
      )}
    </>
  );
}
