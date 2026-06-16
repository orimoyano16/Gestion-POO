import { IObserver } from "../Observers/IObserver";

export class PaymentService {
    // Lista privada de observadores suscritos a este servicio
    private observers: IObserver[] = [];

    // Método para suscribir nuevos observadores
    public attach(observer: IObserver): void {
        this.observers.push(observer);
    }

    // Lógica principal de negocio
    public processPayment(user: string, amount: number): void {
        console.log(`\n[PaymentService] Procesando transacción en la pasarela de pagos para ${user}...`);
        console.log(`[PaymentService] Transacción de $${amount} APROBADA.`);
        
        // ¡Se completó el pago! Disparamos el evento a todos los observadores
        this.notify({ user, amount });
    }

    // Método privado que recorre la lista y avisa a cada uno
    private notify(eventData: any): void {
        console.log(`[PaymentService] Notificando a todos los sistemas suscritos...`);
        for (const observer of this.observers) {
            observer.update(eventData);
        }
    }
}