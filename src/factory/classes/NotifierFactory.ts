import { TChannel } from "../interfaces/TChannel";
import { INotifier } from "../interfaces/INotifier";
import { EmailNotifier } from "./EmailNotifer";
import { SmsNotifier } from "./SmsNotifier";
import { WhatsappNotifier } from "./WhatsappNotifier";

export class NotifierFactory {
  create(channel: TChannel): INotifier {
    switch (channel) {
      case "email":
        return new EmailNotifier();
      case "sms":
        return new SmsNotifier();
      case "whatsapp":
        return new WhatsappNotifier();
      default:
        break;
    }

    throw new Error("Canal no reconocido");
  }
}
