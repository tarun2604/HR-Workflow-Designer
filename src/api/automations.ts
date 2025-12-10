import type { AutomationAction } from "../types/workflow";
import { getAutomationsMock } from "./mockServer";

export async function fetchAutomations(): Promise<AutomationAction[]> {
  return getAutomationsMock();
}
