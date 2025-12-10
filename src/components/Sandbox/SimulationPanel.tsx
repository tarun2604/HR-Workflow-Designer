import React, { useState } from "react";
import type { SimulationResponse, WorkflowEdge, WorkflowNode } from "../../types/workflow";
import { simulateWorkflow } from "../../api/simulate";

interface Props {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

export default function SimulationPanel({ nodes, edges }: Props) {
  const [result, setResult] = useState<SimulationResponse | null>(null);
  const [loading, setLoading] = useState(false);

  const runSimulation = async () => {
    setLoading(true);
    try {
      const res = await simulateWorkflow({ nodes, edges });
      setResult(res);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="sim-panel">
      <div className="sim-panel-header">
        <h2>Workflow Sandbox</h2>
        <button className="small-button" onClick={runSimulation} disabled={loading}>
          {loading ? "Running..." : "Run simulation"}
        </button>
      </div>
      <div style={{ fontSize: "0.7rem", color: "var(--text-secondary)" }}>
        Serialises the current graph, sends it to a mock /simulate API and shows a step-by-step
        execution log.
      </div>
      <div className="sim-log">
        {result ? (
          <>
            {!result.ok && (
              <div style={{ marginBottom: "0.35rem", color: "var(--error-color)" }}>
                <strong>Validation errors:</strong>
                <ul>
                  {result.errors.map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <strong>Execution log</strong>
            </div>
            {result.logs.map((l) => (
              <div key={l.step} className="sim-log-entry">
                <span>
                  <strong>#{l.step}</strong> [{l.nodeKind}] {l.nodeLabel}: {l.message}
                </span>
              </div>
            ))}
            {result.logs.length === 0 && (
              <div style={{ fontSize: "0.7rem", marginTop: "0.25rem" }}>
                No steps could be simulated. Fix validation errors and try again.
              </div>
            )}
          </>
        ) : (
          <div style={{ fontSize: "0.7rem", marginTop: "0.25rem" }}>
            No simulation run yet. Configure the workflow and hit "Run simulation".
          </div>
        )}
      </div>
    </section>
  );
}
