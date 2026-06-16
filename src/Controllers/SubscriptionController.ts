import { IUserRepository } from "../Repositories/Interfaces/IUserRepository";
import { PaymentService } from "../Services/PaymentService";
import { User } from "../Models/User";
import { Subscription } from "../Models/Subscription";

export class SubscriptionController {
    // Recibe las dependencias a través del constructor (Dependency Inversion)
    constructor(
        private userRepository: IUserRepository,
        private paymentService: PaymentService
    ) {}

    public registerAndSubscribe(userId: string, username: string, email: string, plan: string, amount: number): void {
        console.log(`\n======================================================`);
        console.log(`=== INICIANDO FLUJO DE SUSCRIPCIÓN PARA: ${username.toUpperCase()} ===`);
        console.log(`======================================================`);

        // 1. Crear el modelo de usuario y guardarlo usando el repositorio
        const user = new User(userId, username, email);
        this.userRepository.save(user);

        // 2. Crear la suscripción (Modelo puro de datos)
        const subscription = new Subscription(`sub-${userId}`, userId, plan);
        console.log(`[Controller] Suscripción '${plan}' creada exitosamente.`);

        // 3. Procesar el pago. 
        // ¡Ojo aquí! Al llamar a processPayment, el PaymentService disparará 
        // automáticamente todos los Observers sin que el Controller se entere.
        this.paymentService.processPayment(username, amount);
        
        console.log(`=== FLUJO COMPLETADO ===\n`);
    }
}