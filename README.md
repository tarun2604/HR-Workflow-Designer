# HR Workflow Designer (React + React Flow)

This project is a small HR workflow designer prototype built with Vite, React and React Flow. It follows the requirements from the *Build Prototype: HR Workflow Designer Module* brief. fileciteturn0file0

## Features

- React Flow canvas with custom node types:
  - Start
  - Task
  - Approval
  - Automated Step
  - End
- Drag nodes from a left palette onto the canvas, connect them with edges, select to edit. fileciteturn0file0
- Dedicated configuration forms for every node type (right side panel).
- Mock API layer:
  - `GET /automations` – returns a list of available automated actions.
  - `POST /simulate` – accepts the current workflow graph and returns validation plus a step–by–step execution log. fileciteturn0file0
- Workflow sandbox panel to run a simulation of the designed workflow.

There is no backend persistence or authentication; everything runs in the browser.

## Tech stack

- Vite + React + TypeScript
- React Flow for graph editing
- Local mock API helpers for `/automations` and `/simulate`

## Architecture

```
src/
  api/
    automations.ts      # wrapper around mock automation list
    simulate.ts         # wrapper around mock simulation
    mockServer.ts       # local "API" implementation
  components/
    Canvas/
      WorkflowCanvas.tsx
      CustomNodes/
        StartNode.tsx
        TaskNode.tsx
        ApprovalNode.tsx
        AutomatedNode.tsx
        EndNode.tsx
    Forms/
      StartForm.tsx
      TaskForm.tsx
      ApprovalForm.tsx
      AutomatedForm.tsx
      EndForm.tsx
    Layout/
      Sidebar.tsx
      NodeDetailsPanel.tsx
      TopBar.tsx
    Sandbox/
      SimulationPanel.tsx
  hooks/
    useWorkflow.ts       # graph state management and helpers
  types/
    workflow.ts          # shared TypeScript interfaces
  App.tsx
  main.tsx
```

### Canvas & node logic

- `useWorkflow` owns the React Flow `nodes` and `edges` plus convenience helpers to:
  - add a node of a specific type at a given position
  - update node data
  - delete nodes (and their edges)
  - track the currently selected node

- `WorkflowCanvas` is a thin wrapper over `<ReactFlow>`:
  - registers custom node components
  - wires drag-and-drop from the left sidebar
  - notifies when a node is clicked so the details panel can edit it.

### Node configuration forms

Every node type has its own form component under `components/Forms`:

- `StartForm` – title + metadata key–value pairs.
- `TaskForm` – title, description, assignee, due date, and optional custom fields.
- `ApprovalForm` – title, approver role, and auto–approve threshold.
- `AutomatedForm` – title, action selector (from the mock API) and dynamic parameters based on the chosen action.
- `EndForm` – end message + summary flag. fileciteturn0file0

All forms are controlled components; they emit partial updates which `useWorkflow` merges into the node’s data structure.

### Mock API layer

`src/api/mockServer.ts` provides two async helpers:

- `getAutomationsMock()` – hardcoded list of automation actions. The Automations form calls this via `fetchAutomations()`.
- `simulateWorkflowMock()` – an in–memory implementation of `/simulate`:
  - validates structural constraints (single start node, at least one end node, missing connections, simple cycle detection).
  - executes a BFS starting from the Start node to build a step-by-step log of how the workflow would run.

These are wrapped in small functions (`automations.ts`, `simulate.ts`) to keep a clean data layer boundary.

### Workflow Testing / Sandbox

`SimulationPanel` sits below the node form on the right-hand side:

- Serialises the full graph (`nodes` + `edges`) and calls the mock `/simulate`.
- Renders validation errors and a textual execution log. fileciteturn0file0

## Running the project

1. Install dependencies:

```bash
npm install
# or
yarn
```

2. Start the dev server:

```bash
npm run dev
```

3. Open the URL printed in your terminal (typically http://localhost:5173).

## What could be added with more time

- Undo / redo history.
- Import / export of the workflow as JSON.
- Visual error indicators on nodes when validation fails.
- Better layout controls (auto-layout, snapping, zoom presets).
- More advanced simulation (branching conditions, data payload through the graph).
