# Sistema de Gestión de Reservas

Aplicación web desarrollada en React para registrar y gestionar reservas de mesas en un restaurante, evitando conflictos de horarios y duplicaciones.

## Requisitos Previos

Tener instalado Node.js en el sistema.

## Instalación

1. Clonar el repositorio en la máquina local.
2. Abrir una terminal en la carpeta del proyecto.
3. Ejecutar el siguiente comando para instalar las dependencias:
   npm install

## Ejecución

1. En la misma terminal, iniciar el servidor de desarrollo con el comando:
   npm run dev
2. Abrir el navegador web e ingresar a la dirección local proporcionada por Vite (por defecto http://localhost:5173).

## Instrucciones de Uso y Pruebas

1. **Registrar:** Llenar el formulario con nombre, fecha, hora y cantidad de personas, luego presionar "Confirmar Reserva".
2. **Visualizar:** La reserva aparecerá automáticamente en el panel derecho, ordenada cronológicamente.
3. **Validación de Conflictos:** Intentar registrar una nueva reserva utilizando exactamente la misma fecha y hora de una reserva existente. El sistema bloqueará la acción y mostrará una alerta de conflicto en la parte superior.
4. **Eliminar:** Presionar el botón "Eliminar" en cualquier tarjeta de reserva para quitarla de la lista.
