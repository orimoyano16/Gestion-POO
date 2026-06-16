// src/Config/DatabaseConnection.ts

export class DatabaseConnection {
    // 1. La propiedad estática privada que guardará la única instancia
    private static instance: DatabaseConnection;
    
    // 2. Nuestra base de datos simulada en memoria (diccionarios/listas)
    private memoryDB: Record<string, any[]> = { 
        users: [], 
        subscriptions: [] 
    };

    // 3. El constructor privado evita que se use 'new DatabaseConnection()' desde otras clases
    private constructor() {
        console.log("🟢 Inicializando la única conexión a la base de datos...");
    }

    // 4. El método global para obtener la instancia (Crea la instancia solo si no existe)
    public static getInstance(): DatabaseConnection {
        if (!DatabaseConnection.instance) {
            DatabaseConnection.instance = new DatabaseConnection();
        }
        return DatabaseConnection.instance;
    }

    // Método genérico para simular el guardado de datos
    public save(collection: string, data: any): void {
        if (!this.memoryDB[collection]) {
            this.memoryDB[collection] = [];
        }
        this.memoryDB[collection].push(data);
        console.log(`[DB] Dato guardado exitosamente en la colección '${collection}'.`);
    }

    // Método genérico para simular la lectura de datos
    public getAll(collection: string): any[] {
        return this.memoryDB[collection] || [];
    }
}