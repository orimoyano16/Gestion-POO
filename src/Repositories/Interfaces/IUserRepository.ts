import { User } from "../../Models/User";

// Definimos qué operaciones debe tener CUALQUIER repositorio de usuarios
export interface IUserRepository {
    save(user: User): void;
    findById(id: string): User | undefined;
}