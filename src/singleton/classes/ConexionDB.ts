import { IConexionDB } from "../interfaces/IConexionDB";

export class ConexionDB implements IConexionDB {
  private static instance: ConexionDB;

  constructor(
    private host: string = "localhost",
    private port: number = 5432,
    private user: string = "dev-cris",
    private isConected: boolean = false
  ) {}

  connect(): void {
    if (this.isConected) {
      console.log("DB ya está conectada (Singleton).");
      return;
    }

    console.log(`Conectado a DB -> ${this.user}@${this.host}:${this.port}`);
    this.isConected = true;
  }

  static getInstance(): ConexionDB {
    if (!ConexionDB.instance) {
      ConexionDB.instance = new ConexionDB();
    }

    return ConexionDB.instance;
  }

  disconnect(): void {
    if (!this.isConected) {
      console.log("DB ya está desconectada.");
      return;
    }

    console.log("Desconectado de la DB.");
    this.isConected = false;
  }
}
