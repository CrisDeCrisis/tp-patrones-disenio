import { ISubscriber } from "../interfaces/ISubscriber";

export class Subscriber implements ISubscriber {
  constructor(private name: string) {}

  update(data: string): void {
    console.log(`[${this.name}] Nueva notificación: ${data}`);
  }
}
