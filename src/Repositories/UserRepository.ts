import { IUserRepository } from "./Interfaces/IUserRepository";
import { DatabaseConnection } from "../Config/DatabaseConnection";
import { User } from "../Models/User";

export class UserRepository implements IUserRepository {
    // Obtenemos la instancia única de nuestra DB (El Singleton)
    private db = DatabaseConnection.getInstance();

    public save(user: User): void {
        this.db.save("users", user);
        console.log(`[Repository] Usuario ${user.name} guardado en la base de datos.`);
    }

    public findById(id: string): User | undefined {
        const users = this.db.getAll("users");
        return users.find((u: User) => u.id === id);
    }
}