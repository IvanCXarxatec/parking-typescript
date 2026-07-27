import { Vehicle } from "./Vehicle";
import { Stay } from "./Stay";

export class NonResidentVehicle extends Vehicle {
    private pricePerMinute: number = 0.02;

    constructor(licensePlate: string) {
        super(licensePlate);
    }

    manageExit(stay: Stay): void {
        stay.registerExitDateTime();

        const minutes = stay.calculateStayMinutes();
        const amount = minutes * this.pricePerMinute;

        console.log(`Vehículo no residente ${this.getLicensePlate()}`);
        console.log(`Tiempo estacionado: ${minutes} minutos`);
        console.log(`Importe a pagar: ${amount.toFixed(2)} €`);
    }
}