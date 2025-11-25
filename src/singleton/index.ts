import { ConexionDB } from "./classes/ConexionDB";

export async function runSingleton(): Promise<void> {
  const db1 = ConexionDB.getInstance();
  const db2 = ConexionDB.getInstance();

  console.log("\n");
  console.log("=== SINGLETON: ConexionDB de Inventario ===");
  db1.connect();
  db2.connect();
  db1.disconnect();
  db2.disconnect();
}
