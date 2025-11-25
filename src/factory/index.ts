import { NotifierFactory } from "./classes/NotifierFactory";
import { INotifier } from "./interfaces/INotifier";

export async function runFactory(): Promise<void> {
  console.log("\n");
  console.log("=== FACTORY ===");

  const notifierFactory: NotifierFactory = new NotifierFactory();

  const email: INotifier = notifierFactory.create("email");
  const sms: INotifier = notifierFactory.create("sms");
  const whatsapp: INotifier = notifierFactory.create("whatsapp");

  email.send(
    "dev-cris@gmail.com",
    "Recordatorio, exposición final - 05/12/2025"
  );
  sms.send("+543704123456", "Tu nota de TLP, ya está disponible!");
  whatsapp.send(
    "+543704123456",
    "Se programo clase de apoyo para el sábado a las 17hs"
  );
}
