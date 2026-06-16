 export class Subscription {
    constructor(
        public id: string,
        public userId: string,
        public planName: string,
        public isActive: boolean = true
    ) {}
}