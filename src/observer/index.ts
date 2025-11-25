import { Publisher } from "./classes/Profesor";
import { Subscriber } from "./classes/Student";

export async function runObserver(): Promise<void> {
  const observer = new Publisher("Centurion Agustín");
  const subscriber1 = new Subscriber("Nazareno Speit");
  const subscriber2 = new Subscriber("Britez Milagros");

  console.log("\n");
  console.log("==== OBSERVER: Profesor -> Alumnos ===");

  observer.subscribe(subscriber1);
  observer.subscribe(subscriber2);

  observer.publish(
    "Recordatorio: entrega de tarea atrasadas. - Fecha límite: 27/11/2025"
  );

  observer.unsubscribe(subscriber1);

  observer.publish("Recordatorio: examen recuperatorio. - Fecha: 27/11/2025");
}
