import { INotification } from "./INotification";

export class SmsNotification implements INotification {
    send(message: string): void {
        console.log(`[SMS] Enviando mensaje de texto: ${message}`);
    }
}