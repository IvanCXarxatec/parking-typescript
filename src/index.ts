import readlineSync from "readline-sync";
import { Parking } from "./Parking";

const parking = new Parking();

let option = "";

while (option !== "0") {
    console.log("\n===== APARCAMIENTO =====");
    console.log("1. Registrar entrada");
    console.log("2. Registrar salida");
    console.log("3. Dar de alta vehículo oficial");
    console.log("4. Dar de alta vehículo de residente");
    console.log("5. Comienza mes");
    console.log("6. Generar informe de pagos de residentes");
    console.log("0. Salir");

    option = readlineSync.question("Elige una opcion: ");

    if (option === "1") {
        const plate = readlineSync.question("Introduce la matricula: ");
        parking.registerEntry(plate);
    } else if (option === "2") {
        const plate = readlineSync.question("Introduce la matricula: ");
        parking.registerExit(plate);
    } else if (option === "3") {
        const plate = readlineSync.question("Introduce la matricula oficial: ");
        parking.registerOfficialVehicle(plate);
    } else if (option === "4") {
        const plate = readlineSync.question("Introduce la matricula residente: ");
        parking.registerResidentVehicle(plate);
    } else if (option === "5") {
        parking.startMonth();
    } else if (option === "6") {
        const report = parking.generateResidentReport();
        console.log(report);
    } else if (option === "0") {
        console.log("Saliendo del programa...");
    } else {
        console.log("Opcion no valida.");
    }
}