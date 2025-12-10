import type { SimulationRequest, SimulationResponse } from "../types/workflow";
import { simulateWorkflowMock } from "./mockServer";

export async function simulateWorkflow(req: SimulationRequest): Promise<SimulationResponse> {
  return simulateWorkflowMock(req);
}
