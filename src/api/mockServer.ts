import type {
  AutomationAction,
  SimulationRequest,
  SimulationResponse,
  SimulationLogEntry,
  NodeKind
} from "../types/workflow";

const automations: AutomationAction[] = [
  { id: "send_email", label: "Send Email", params: ["to", "subject"] },
  { id: "generate_doc", label: "Generate Document", params: ["template", "recipient"] },
  { id: "create_ticket", label: "Create Helpdesk Ticket", params: ["queue", "priority"] }
];

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getAutomationsMock(): Promise<AutomationAction[]> {
  await sleep(200);
  return automations;
}

function traverseWorkflow(req: SimulationRequest): SimulationResponse {
  const { nodes, edges } = req;
  const errors: string[] = [];
  const logs: SimulationLogEntry[] = [];

  const startNodes = nodes.filter((n) => n.data.kind === "start");
  if (startNodes.length === 0) {
    errors.push("No Start node found.");
  }
  if (startNodes.length > 1) {
    errors.push("Only one Start node is allowed.");
  }

  const endNodes = nodes.filter((n) => n.data.kind === "end");
  if (endNodes.length === 0) {
    errors.push("No End node found.");
  }

  const indegree: Record<string, number> = {};
  const outdegree: Record<string, number> = {};
  nodes.forEach((n) => {
    indegree[n.id] = 0;
    outdegree[n.id] = 0;
  });
  edges.forEach((e) => {
    if (e.source in outdegree) outdegree[e.source]++;
    if (e.target in indegree) indegree[e.target]++;
  });

  nodes.forEach((n) => {
    if (n.data.kind !== "start" && indegree[n.id] === 0) {
      errors.push(`Node "${n.data.label}" has no incoming connection.`);
    }
    if (n.data.kind !== "end" && outdegree[n.id] === 0) {
      errors.push(`Node "${n.data.label}" has no outgoing connection.`);
    }
  });

  const adjacency: Record<string, string[]> = {};
  edges.forEach((e) => {
    if (!adjacency[e.source]) adjacency[e.source] = [];
    adjacency[e.source].push(e.target);
  });

  const visited = new Set<string>();
  const stack = new Set<string>();
  const cycleNodes = new Set<string>();

  function dfs(nodeId: string) {
    if (stack.has(nodeId)) {
      cycleNodes.add(nodeId);
      return;
    }
    if (visited.has(nodeId)) return;
    visited.add(nodeId);
    stack.add(nodeId);
    (adjacency[nodeId] || []).forEach((next) => dfs(next));
    stack.delete(nodeId);
  }

  startNodes.forEach((n) => dfs(n.id));
  if (cycleNodes.size > 0) {
    errors.push("Cycle detected in workflow graph.");
  }

  let stepCounter = 1;
  const enqueueLog = (nodeId: string, kind: NodeKind, label: string, message: string) => {
    logs.push({
      step: stepCounter++,
      nodeId,
      nodeKind: kind,
      nodeLabel: label,
      message
    });
  };

  if (errors.length === 0 && startNodes[0]) {
    const q: string[] = [startNodes[0].id];
    const visitedExec = new Set<string>();

    while (q.length) {
      const id = q.shift()!;
      if (visitedExec.has(id)) continue;
      visitedExec.add(id);
      const node = nodes.find((n) => n.id === id);
      if (!node) continue;
      const kind = node.data.kind;
      const label = node.data.label;

      switch (kind) {
        case "start":
          enqueueLog(id, kind, label, "Workflow started.");
          break;
        case "task":
          enqueueLog(id, kind, label, "Human task assigned.");
          break;
        case "approval":
          enqueueLog(id, kind, label, "Awaiting approval.");
          break;
        case "automated":
          enqueueLog(id, kind, label, "Automated step executed.");
          break;
        case "end":
          enqueueLog(id, kind, label, "Workflow completed.");
          break;
      }

      (adjacency[id] || []).forEach((next) => {
        if (!visitedExec.has(next)) q.push(next);
      });
    }
  }

  return {
    ok: errors.length === 0,
    errors,
    logs
  };
}

export async function simulateWorkflowMock(req: SimulationRequest): Promise<SimulationResponse> {
  await sleep(350);
  return traverseWorkflow(req);
}
