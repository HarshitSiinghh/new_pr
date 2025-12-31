import { mockTasks } from "../mocks/taskMock";
// import { mockUser, mockActivity } from "../mocks/userMock";
// import axiosClient from "../api/axiosClient";  // later when backend ready
 import { mockUser, mockActivity } from "@/mocks/userMock";
const useMock = true; // 🔥 set to false when backend is ready

/* ----------------------  TASKS (Dashboard) ---------------------- */
export async function getTasks(): Promise<any[]> {
  if (useMock) return mockTasks;

  // const res = await axiosClient.get("/tasks");
  // return res.data;

  return [];
}

/* ----------------------  USER PROFILE  -------------------------- */
export async function getUserProfile(): Promise<any> {
  if (useMock) return mockUser;

  // const res = await axiosClient.get("/user/profile");
  // return res.data;

  return {};
}

/* ----------------------  USER ACTIVITY  ------------------------- */
export async function getUserActivity(): Promise<any[]> {
  if (useMock) return mockActivity;

  // const res = await axiosClient.get("/user/activity");
  // return res.data;

  return [];
}
