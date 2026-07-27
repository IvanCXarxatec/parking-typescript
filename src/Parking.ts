import { Vehicle } from "./Vehicle";
import { OfficialVehicle } from "./OfficialVehicle";
import { ResidentVehicle } from "./ResidentVehicle";
import { NonResidentVehicle } from "./NonResidentVehicle";
import { Stay } from "./Stay";

export class Parking {
    private registeredVehicles: Vehicle[] = [];
    private stays: Stay[] = [];

    registerOfficialVehicle(licensePlate: string): void {
        const vehicle = new OfficialVehicle(licensePlate);
        this.registeredVehicles.push(vehicle);

        console.log(`Vehículo oficial ${vehicle.getLicensePlate()} dado de alta.`);
    }

    registerResidentVehicle(licensePlate: string): void {
        const vehicle = new ResidentVehicle(licensePlate);
        this.registeredVehicles.push(vehicle);

        console.log(`Vehículo residente ${vehicle.getLicensePlate()} dado de alta.`);
    }

    registerEntry(licensePlate: string): void {
        const cleanPlate = licensePlate.toUpperCase().trim();

        if (this.isVehicleInside(cleanPlate)) {
            console.log("Ese vehículo ya está dentro del parking.");
            return;
        }

        const vehicle = this.findRegisteredVehicle(cleanPlate) ?? new NonResidentVehicle(cleanPlate);
        const stay = new Stay(vehicle);

        this.stays.push(stay);

        console.log(`Entrada registrada para ${cleanPlate}.`);
    }

    registerExit(licensePlate: string): void {
        const cleanPlate = licensePlate.toUpperCase().trim();

        const stay = this.findOpenStay(cleanPlate);

        if (!stay) {
            console.log("No hay ninguna estancia abierta para esa matrícula.");
            return;
        }

        const vehicle = stay.getVehicle();

        vehicle.manageExit(stay);
    }

    startMonth(): void {
        this.removeOfficialStays();

        this.registeredVehicles.forEach((vehicle) => {
            if (vehicle instanceof ResidentVehicle) {
                vehicle.resetParkedTimeCurrentMonth();
            }
        });

        console.log("Nuevo mes iniciado.");
        console.log("Estancias oficiales eliminadas y minutos de residentes reiniciados.");
    }

    generateResidentReport(): string {
        let report = "MATRÍCULA | TIEMPO ESTACIONADO | CANTIDAD A PAGAR\n";
        report += "-------------------------------------------------\n";

        this.registeredVehicles.forEach((vehicle) => {
            if (vehicle instanceof ResidentVehicle) {
                const plate = vehicle.getLicensePlate();
                const minutes = vehicle.getParkedTimeCurrentMonth();
                const amount = vehicle.calculateMonthlyPayment();

                report += `${plate} | ${minutes} minutos | ${amount.toFixed(2)} €\n`;
            }
        });

        return report;
    }

    private findRegisteredVehicle(licensePlate: string): Vehicle | undefined {
        return this.registeredVehicles.find(
            (vehicle) => vehicle.getLicensePlate() === licensePlate
        );
    }

    private findOpenStay(licensePlate: string): Stay | undefined {
        return this.stays.find(
            (stay) =>
                stay.getVehicle().getLicensePlate() === licensePlate &&
                !stay.getExitDateTime()
        );
    }

    private isVehicleInside(licensePlate: string): boolean {
        return this.findOpenStay(licensePlate) !== undefined;
    }

    private removeOfficialStays(): void {
        this.stays = this.stays.filter(
            (stay) => !(stay.getVehicle() instanceof OfficialVehicle)
        );
    }
}