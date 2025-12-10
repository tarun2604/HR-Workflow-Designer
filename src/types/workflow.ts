import type { Edge, Node } from "reactflow";

export type NodeKind = "start" | "task" | "approval" | "automated" | "end";

export interface BaseNodeData {
  label: string;
  kind: NodeKind;
}

export interface StartNodeData extends BaseNodeData {
  kind: "start";
  metadata: Record<string, string>;
}

export interface TaskNodeData extends BaseNodeData {
  kind: "task";
  description?: string;
  assignee?: string;
  dueDate?: string;
  customFields: Record<string, string>;
}

export interface ApprovalNodeData extends BaseNodeData {
  kind: "approval";
  approverRole: string;
  autoApproveThreshold?: number;
}

export interface AutomatedNodeData extends BaseNodeData {
  kind: "automated";
  actionId?: string;
  params: Record<string, string>;
}

export interface EndNodeData extends BaseNodeData {
  kind: "end";
  message?: string;
  summary: boolean;
}

export type WorkflowNodeData =
  | StartNodeData
  | TaskNodeData
  | ApprovalNodeData
  | AutomatedNodeData
  | EndNodeData;

export type WorkflowNode = Node<WorkflowNodeData>;

export type WorkflowEdge = Edge;

export interface AutomationAction {
  id: string;
  label: string;
  params: string[];
}

export interface SimulationRequest {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

export interface SimulationLogEntry {
  step: number;
  nodeId: string;
  nodeLabel: string;
  nodeKind: NodeKind;
  message: string;
}

export interface SimulationResponse {
  ok: boolean;
  errors: string[];
  logs: SimulationLogEntry[];
}
