const { registrarCita, leerCitas } = require("./operaciones");

const operacion = process.argv[2];

if (operacion === "registrar") {
  const [nombre, edad, especie, color, enfermedad] = process.argv.slice(3);
  registrarCita(nombre, edad, especie, color, enfermedad);
}

if (operacion === "leer") {
  leerCitas();
}
