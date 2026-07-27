import { Stay } from "./Stay";

export abstract class Vehicle {
    private licensePlate: string;

    constructor(licensePlate: string) {
        this.licensePlate = licensePlate.toUpperCase().trim();
    }

    getLicensePlate(): string {
        return this.licensePlate;
    }

    abstract manageExit(stay: Stay): void;
}