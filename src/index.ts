import { UserRepository } from "./Repositories/UserRepository";
import { PaymentService } from "./Services/PaymentService";
import { EmailNotificationObserver } from "./Observers/EmailNotificationObserver";
import { AccessControlObserver } from "./Observers/AccessControlObserver";
import { SubscriptionController } from "./Controllers/SubscriptionController";

console.log("🚀 Iniciando Sistema de Gestión de Suscripciones y Facturación Premium\n");

// --- 1. CONFIGURACIÓN DE DEPENDENCIAS (Simulando un contenedor IoC) ---
const userRepository = new UserRepository();
const paymentService = new PaymentService();

// --- 2. CONFIGURACIÓN DEL PATRÓN OBSERVER ---
// Instanciamos los observadores que creamos
const emailObserver = new EmailNotificationObserver();
const accessObserver = new AccessControlObserver();

// "Suscribimos" los observadores al servicio de pagos
paymentService.attach(emailObserver);
paymentService.attach(accessObserver);

// --- 3. INICIALIZAR EL CONTROLADOR ---
// Le inyectamos las dependencias listas para usar
const subscriptionController = new SubscriptionController(userRepository, paymentService);

// --- 4. PRUEBA DE CONCEPTO (EJECUCIÓN DE CASOS DE USO) ---

// Caso de Uso 1: Usuario compra un plan Premium
subscriptionController.registerAndSubscribe(
    "1001", 
    "UsuarioDemo", 
    "demo@correo.com", 
    "Premium Plan", 
    1500
);

// Caso de Uso 2: Otro usuario se registra con un plan Básico
subscriptionController.registerAndSubscribe(
    "1002", 
    "EstudianteIT", 
    "estudiante@correo.com", 
    "Basic Plan", 
    500
);