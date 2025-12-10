import React, { useCallback } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  NodeTypes,
  ReactFlowInstance
} from "reactflow";
import "reactflow/dist/style.css";
import type { WorkflowNode, WorkflowEdge } from "../../types/workflow";
import StartNode from "./CustomNodes/StartNode";
import TaskNode from "./CustomNodes/TaskNode";
import ApprovalNode from "./CustomNodes/ApprovalNode";
import AutomatedNode from "./CustomNodes/AutomatedNode";
import EndNode from "./CustomNodes/EndNode";

const nodeTypes: NodeTypes = {
  startNode: StartNode,
  taskNode: TaskNode,
  approvalNode: ApprovalNode,
  automatedNode: AutomatedNode,
  endNode: EndNode
};

const NODE_KIND_KEY = "application/x-workflow-node-kind";

export interface WorkflowCanvasProps {
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  onNodesChange: any;
  onEdgesChange: any;
  onConnect: any;
  setSelectedNodeId: (id: string | null) => void;
  addNodeOfType: (kind: any, position: { x: number; y: number }) => void;
}

export default function WorkflowCanvas(props: WorkflowCanvasProps) {
  const { nodes, edges, onNodesChange, onEdgesChange, onConnect, setSelectedNodeId, addNodeOfType } =
    props;

  const onInit = useCallback((instance: ReactFlowInstance) => {
    // store instance if needed
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const reactFlowBounds = (event.currentTarget as HTMLDivElement).getBoundingClientRect();
      const kind = event.dataTransfer.getData(NODE_KIND_KEY);
      if (!kind) return;

      const position = {
        x: event.clientX - reactFlowBounds.left - 80,
        y: event.clientY - reactFlowBounds.top
      };

      addNodeOfType(kind, position);
    },
    [addNodeOfType]
  );

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  return (
    <ReactFlow
      nodeTypes={nodeTypes}
      nodes={nodes}
      edges={edges}
      onNodesChange={onNodesChange}
      onEdgesChange={onEdgesChange}
      onConnect={onConnect}
      onInit={onInit}
      onDrop={onDrop}
      onDragOver={onDragOver}
      onNodeClick={(_, node) => setSelectedNodeId(node.id)}
      fitView
    >
      <Background />
      <Controls />
      <MiniMap />
    </ReactFlow>
  );
}

export { NODE_KIND_KEY };
