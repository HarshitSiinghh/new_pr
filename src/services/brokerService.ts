import { mockBrokers } from "../mocks/brokersMock";
// import axiosClient from "../api/axiosClient";

const useMock = true; // switch to false when backend is built

export async function getBrokers() {
  if (useMock) return mockBrokers;

  // Real API later:
  // const res = await axiosClient.get("/brokers");
  // return res.data;

  return [];
}
