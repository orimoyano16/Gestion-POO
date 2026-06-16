import { INotification } from "./INotification";
import { EmailNotification } from "./EmailNotification";
import { SmsNotification } from "./SmsNotification";

export class NotificationFactory {
    public static createNotification(type: string): INotification {
        switch (type.toLowerCase()) {
            case "email":
                return new EmailNotification();
            case "sms":
                return new SmsNotification();
            default:
                throw new Error(`El tipo de notificación '${type}' no está soportado.`);
        }
    }
}