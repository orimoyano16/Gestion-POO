import { IObserver } from "./IObserver";
import { NotificationFactory } from "../Factories/NotificationFactory";

export class EmailNotificationObserver implements IObserver {
    public update(eventData: any): void {
        console.log(`\n[Observer - Email] Detectado un pago de ${eventData.user}...`);
        
        // Usamos la Factory para crear una notificación por email
        const emailNotifier = NotificationFactory.createNotification("email");
        emailNotifier.send(`¡Gracias por tu pago de $${eventData.amount}! Tu factura ha sido generada.`);
    }
}