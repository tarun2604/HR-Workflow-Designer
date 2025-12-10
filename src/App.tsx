import React from "react";
import Sidebar from "./components/Layout/Sidebar";
import TopBar from "./components/Layout/TopBar";
import WorkflowCanvas from "./components/Canvas/WorkflowCanvas";
import NodeDetailsPanel from "./components/Layout/NodeDetailsPanel";
import SimulationPanel from "./components/Sandbox/SimulationPanel";
import { useWorkflow } from "./hooks/useWorkflow";

function App() {
  const {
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
  } = useWorkflow();

  const handleReset = () => {
    window.location.reload();
  };

  return (
    <div className="app-shell">
      <TopBar onReset={handleReset} />
      <Sidebar />
      <main className="canvas-wrapper">
        <div className="canvas-inner">
          <WorkflowCanvas
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onConnect={onConnect}
            setSelectedNodeId={setSelectedNodeId}
            addNodeOfType={addNodeOfType}
          />
        </div>
      </main>
      <aside className="sidepanel">
        <NodeDetailsPanel node={selectedNode} updateNode={updateNodeData} deleteNode={deleteNode} />
        <SimulationPanel nodes={nodes} edges={edges} />
      </aside>
    </div>
  );
}

export default App;
