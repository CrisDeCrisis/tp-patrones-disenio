import { IPublisher } from "../interfaces/IPublisher";
import { ISubscriber } from "../interfaces/ISubscriber";

export class Publisher implements IPublisher {
  private subscribers: ISubscriber[] = [];

  constructor(private profesor: string = "Profesor") {}

  subscribe(subscriber: ISubscriber): void {
    this.subscribers.push(subscriber);
  }

  unsubscribe(subscriber: ISubscriber): void {
    this.subscribers = this.subscribers.filter((sub) => sub !== subscriber);
  }

  publish(data: string): void {
    console.log(`[${this.profesor}] Publicó. ${data}`);
    this.subscribers.forEach((subscriber) => subscriber.update(data));
  }
}
