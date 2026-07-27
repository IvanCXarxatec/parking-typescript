# Práctica Parking - TypeScript

Aplicación de consola desarrollada en TypeScript para gestionar un aparcamiento.

## Funcionalidades

La aplicación permite:

1. Registrar entrada de vehículos.
2. Registrar salida de vehículos.
3. Dar de alta vehículos oficiales.
4. Dar de alta vehículos residentes.
5. Comenzar un nuevo mes.
6. Generar informe de pagos de residentes.

## Tipos de vehículos

### Vehículo oficial

No paga al salir. Sus estancias se eliminan al comenzar el mes.

### Vehículo residente

No paga al salir. Acumula minutos durante el mes y paga al generar el informe mensual.

Tarifa: 0.002 € por minuto.

### Vehículo no residente

Paga cada vez que sale del parking.

Tarifa: 0.02 € por minuto.

## Instalación

Para instalar las dependencias del proyecto:

```bash
npm install