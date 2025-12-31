// src/services/taskService.ts
import { mockTasks } from "../mocks/taskMock";

const useMock = true;

export async function getTasks(): Promise<any[]> {
  if (useMock) return mockTasks;

  // const res = await axiosClient.get("/tasks");
  // return res.data;

  return []; // ensure type safety
}
