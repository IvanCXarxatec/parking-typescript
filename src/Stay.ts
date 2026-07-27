import { Vehicle } from "./Vehicle";

export class Stay {
    private vehicle: Vehicle;
    private entryDateTime: Date;
    private exitDateTime?: Date;

    constructor(vehicle: Vehicle) {
        this.vehicle = vehicle;
        this.entryDateTime = new Date();
    }

    getVehicle(): Vehicle {
        return this.vehicle;
    }

    getEntryDateTime(): Date {
        return this.entryDateTime;
    }

    getExitDateTime(): Date | undefined {
        return this.exitDateTime;
    }

    registerExitDateTime(): void {
        this.exitDateTime = new Date();
    }

    calculateStayMinutes(): number {
        if (!this.exitDateTime) {
            return 0;
        }

        const milliseconds = this.exitDateTime.getTime() - this.entryDateTime.getTime();
        const minutes = milliseconds / 60000;

        return parseFloat(minutes.toFixed(2));
    }
}