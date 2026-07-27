import { Vehicle } from "./Vehicle";
import { Stay } from "./Stay";

export class ResidentVehicle extends Vehicle {
    private parkedTimeCurrentMonth: number = 0;
    private pricePerMinute: number = 0.002;

    constructor(licensePlate: string) {
        super(licensePlate);
    }

    getParkedTimeCurrentMonth(): number {
        return this.parkedTimeCurrentMonth;
    }

    addTimeOfCurrentStay(minutes: number): void {
        this.parkedTimeCurrentMonth += minutes;
    }

    calculateMonthlyPayment(): number {
        return this.parkedTimeCurrentMonth * this.pricePerMinute;
    }

    resetParkedTimeCurrentMonth(): void {
        this.parkedTimeCurrentMonth = 0;
    }

    manageExit(stay: Stay): void {
        stay.registerExitDateTime();

        const minutes = stay.calculateStayMinutes();
        this.addTimeOfCurrentStay(minutes);

        console.log(`Vehículo residente ${this.getLicensePlate()} registrado. No paga ahora.`);
        console.log(`Minutos acumulados este mes: ${this.parkedTimeCurrentMonth}`);
    }
}