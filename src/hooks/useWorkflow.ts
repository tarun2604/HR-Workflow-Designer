import { useCallback, useState } from "react";
import {
  Connection,
  Edge,
  Node,
  OnEdgesChange,
  OnNodesChange,
  addEdge,
  applyEdgeChanges,
  applyNodeChanges
} from "reactflow";
import type { NodeKind, WorkflowEdge, WorkflowNode, WorkflowNodeData } from "../types/workflow";

let idCounter = 1;
const nextId = () => `node_${idCounter++}`;

export interface UseWorkflowResult {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  selectedNode: WorkflowNode | null;
  onNodesChange: OnNodesChange;
  onEdgesChange: OnEdgesChange;
  onConnect: (connection: Connection) => void;
  setSelectedNodeId: (id: string | null) => void;
  addNodeOfType: (kind: NodeKind, position: { x: number; y: number }) => void;
  updateNodeData: (id: string, data: Partial<WorkflowNodeData>) => void;
  deleteNode: (id: string) => void;
}

export function useWorkflow(): UseWorkflowResult {
  const [nodes, setNodes] = useState<WorkflowNode[]>([
    {
      id: nextId(),
      type: "startNode",
      position: { x: 100, y: 120 },
      data: {
        kind: "start",
        label: "Start",
        metadata: {}
      }
    }
  ]);

  const [edges, setEdges] = useState<WorkflowEdge[]>([]);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const onNodesChange: OnNodesChange = useCallback(
    (changes) => setNodes((nds) => applyNodeChanges(changes, nds)),
    []
  );

  const onEdgesChange: OnEdgesChange = useCallback(
    (changes) => setEdges((eds) => applyEdgeChanges(changes, eds)),
    []
  );

  const onConnect = useCallback(
    (connection: Connection) => {
      setEdges((eds) => addEdge({ ...connection, type: "smoothstep" } as Edge, eds));
    },
    []
  );

  const addNodeOfType = useCallback(
    (kind: NodeKind, position: { x: number; y: number }) => {
      const id = nextId();
      let type: Node["type"] = "taskNode";
      let data: WorkflowNodeData;

      switch (kind) {
        case "start":
          type = "startNode";
          data = { kind: "start", label: "Start", metadata: {} };
          break;
        case "task":
          type = "taskNode";
          data = { kind: "task", label: "Task", description: "", assignee: "", dueDate: "", customFields: {} };
          break;
        case "approval":
          type = "approvalNode";
          data = { kind: "approval", label: "Approval", approverRole: "Manager", autoApproveThreshold: 0 };
          break;
        case "automated":
          type = "automatedNode";
          data = { kind: "automated", label: "Automated Step", actionId: undefined, params: {} };
          break;
        case "end":
          type = "endNode";
          data = { kind: "end", label: "End", message: "Completed", summary: true };
          break;
      }

      const newNode: WorkflowNode = {
        id,
        type,
        position,
        data
      };

      setNodes((prev) => [...prev, newNode]);
      setSelectedNodeId(id);
    },
    []
  );

  const updateNodeData = useCallback((id: string, data: Partial<WorkflowNodeData>) => {
    setNodes((nodes) =>
      nodes.map((n) =>
        n.id === id
          ? {
              ...n,
              data: {
                ...n.data,
                ...data
              }
            }
          : n
      )
    );
  }, []);

  const deleteNode = useCallback((id: string) => {
    setNodes((nodes) => nodes.filter((n) => n.id !== id));
    setEdges((edges) => edges.filter((e) => e.source !== id && e.target !== id));
    setSelectedNodeId((current) => (current === id ? null : current));
  }, []);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) ?? null;

  return {
    nodes,
    edges,
    selectedNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
    setSelectedNodeId,
    addNodeOfType,
    updateNodeData,
    deleteNode
  };
}
