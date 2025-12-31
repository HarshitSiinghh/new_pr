import { mockKaizenSubmissions } from "../mocks/kaizenMock";
// import axiosClient from "../api/axiosClient";

const useMock = true; // change to false later when backend ready

export async function submitKaizen(data: any) {
  if (useMock) {
    mockKaizenSubmissions.push({
      ...data,
      id: "K-" + (mockKaizenSubmissions.length + 1), 
      submittedAt: new Date().toLocaleString(),
    });

    return { success: true, message: "Submitted to mock DB" };
  }

  // When backend is ready:
  // const res = await axiosClient.post("/kaizen/submit", data);
  // return res.data;
}
