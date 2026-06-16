
# _Sistema de Gestión de Suscripciones y Facturación Premium_
### _Moyano Oriana_

Diagrama de Clases UML: Un esquema donde se visualice claramente cómo interactúan los patrones (especialmente cómo el Controller usa el Repository y cómo el Observer se desacopla del servicio principal).


``` mermaid
classDiagram
    %% Singleton
    class DatabaseConnection {
        -static instance: DatabaseConnection
        -memoryDB: Record
        -constructor()
        +static getInstance() DatabaseConnection
        +save(collection, data) void
        +getAll(collection) any[]
    }

    %% Interfaces (SOLID - Dependency Inversion)
    class IUserRepository {
        <<interface>>
        +save(user) void
        +findById(id) User
    }
    class INotification {
        <<interface>>
        +send(message) void
    }
    class IObserver {
        <<interface>>
        +update(eventData) void
    }

    %% Repository
    class UserRepository {
        -db: DatabaseConnection
        +save(user) void
        +findById(id) User
    }
    IUserRepository <|.. UserRepository
    UserRepository --> DatabaseConnection : Usa

    %% Factory
    class NotificationFactory {
        +static createNotification(type) INotification
    }
    class EmailNotification {
        +send(message) void
    }
    class SmsNotification {
        +send(message) void
    }
    INotification <|.. EmailNotification
    INotification <|.. SmsNotification
    NotificationFactory ..> EmailNotification : Crea
    NotificationFactory ..> SmsNotification : Crea

    %% Observer & Service
    class PaymentService {
        -observers: IObserver[]
        +attach(observer: IObserver) void
        +processPayment(user, amount) void
        -notify(eventData) void
    }
    class EmailNotificationObserver {
        +update(eventData) void
    }
    class AccessControlObserver {
        +update(eventData) void
    }
    IObserver <|.. EmailNotificationObserver
    IObserver <|.. AccessControlObserver
    PaymentService o-- IObserver : Notifica
    EmailNotificationObserver ..> NotificationFactory : Usa

    %% Controller (MVC)
    class SubscriptionController {
        -userRepository: IUserRepository
        -paymentService: PaymentService
        +registerAndSubscribe(userId, username, email, plan, amount) void
    }
    SubscriptionController --> IUserRepository : Inyección
    SubscriptionController --> PaymentService : Inyección
    SubscriptionController --> PaymentService : Inyección
