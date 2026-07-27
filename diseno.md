# Documento de diseño - Práctica Parking

## Objetivo

La aplicación permite gestionar un aparcamiento de pago desde consola usando TypeScript y programación orientada a objetos.

El programa permite registrar entradas y salidas de vehículos, dar de alta vehículos oficiales y residentes, comenzar un nuevo mes y generar un informe de pagos de residentes.

## Casos de uso implementados

1. Registrar entrada de un vehículo.
2. Registrar salida de un vehículo.
3. Dar de alta un vehículo oficial.
4. Dar de alta un vehículo residente.
5. Comenzar mes.
6. Generar informe de pagos de residentes.

## Clases utilizadas

### Vehicle

Clase base abstracta para todos los vehículos.

Contiene la matrícula y define el método `manageExit()`, que será implementado por cada tipo de vehículo.

### OfficialVehicle

Representa un vehículo oficial.

No paga al salir del parking. Al comenzar el mes, sus estancias se eliminan del sistema.

### ResidentVehicle

Representa un vehículo residente.

No paga en cada salida. En su lugar, acumula los minutos estacionados durante el mes. El pago mensual se calcula multiplicando los minutos acumulados por la tarifa de residente.

Tarifa utilizada:

0.002 € por minuto.

### NonResidentVehicle

Representa un vehículo no residente.

No se da de alta previamente. Si entra un vehículo que no está registrado como oficial ni residente, se trata como no residente.

Paga cada vez que sale del parking.

Tarifa utilizada:

0.02 € por minuto.

### Stay

Representa una estancia en el parking.

Guarda:

- vehículo;
- fecha y hora de entrada;
- fecha y hora de salida.

También calcula los minutos estacionados restando la fecha de entrada a la fecha de salida.

### Parking

Clase principal de gestión del aparcamiento.

Se encarga de:

- registrar vehículos oficiales;
- registrar vehículos residentes;
- registrar entradas;
- registrar salidas;
- buscar vehículos registrados;
- buscar estancias abiertas;
- comenzar un nuevo mes;
- generar el informe de residentes.

### index.ts

Archivo principal de ejecución.

Muestra el menú por consola, lee la opción elegida por el usuario y delega las acciones en la clase `Parking`.

## Diagrama simple de herencia

Vehicle

├── OfficialVehicle

├── ResidentVehicle

└── NonResidentVehicle

## Decisión de diseño principal

Cada tipo de vehículo implementa su propia forma de gestionar la salida mediante el método `manageExit()`.

De esta forma se aplica polimorfismo y se evita tener muchas condiciones repartidas por el programa.

Por ejemplo:

- el vehículo oficial no paga;
- el vehículo residente acumula minutos;
- el vehículo no residente calcula el importe a pagar en cada salida.

## Estructura del proyecto

parking-typescript/

├── src/

│   ├── index.ts

│   ├── Vehicle.ts

│   ├── OfficialVehicle.ts

│   ├── ResidentVehicle.ts

│   ├── NonResidentVehicle.ts

│   ├── Stay.ts

│   └── Parking.ts

├── package.json

├── tsconfig.json

├── README.md

├── diseno.md

└── informe-residentes.txt