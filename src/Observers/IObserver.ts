export interface IObserver {
    // Recibe los datos del evento (ej. quién pagó y cuánto)
    update(eventData: any): void;
}