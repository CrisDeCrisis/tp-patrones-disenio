import { SimpleHttpClient } from "./classes/SimpleHttpClient";

export async function runAdapter(): Promise<void> {
  const url = "https://jsonplaceholder.typicode.com/todos/1";
  const client = new SimpleHttpClient();

  const fetchClient = await client.getUsersFetch(url);
  const axiosClient = await client.getUsersAxios(url);

  console.log("\n");
  console.log("=== ADAPTER: Fetch <-> Axios ===");
  console.log("Fetch result:", fetchClient);
  console.log("Axios result:", axiosClient);
}
