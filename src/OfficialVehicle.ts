import { Vehicle } from "./Vehicle";
import { Stay } from "./Stay";

export class OfficialVehicle extends Vehicle {
    constructor(licensePlate: string) {
        super(licensePlate);
    }

    manageExit(stay: Stay): void {
        stay.registerExitDateTime();

        console.log(`Vehículo oficial ${this.getLicensePlate()} registrado. No debe pagar.`);
    }
}