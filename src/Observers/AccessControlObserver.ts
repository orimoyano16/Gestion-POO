import { IObserver } from "./IObserver";

export class AccessControlObserver implements IObserver {
    public update(eventData: any): void {
        console.log(`[Observer - Access] Actualizando permisos para el usuario ${eventData.user}...`);
        console.log(`[Observer - Access] ¡Accesos premium activados con éxito!`);
    }
}