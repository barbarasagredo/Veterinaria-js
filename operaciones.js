const fs = require("fs");

const registrarCita = (nombre, edad, especie, color, enfermedad) => {
  const cita = {
    nombre,
    edad,
    especie,
    color,
    enfermedad,
  };

  const citasCreadas = JSON.parse(fs.readFileSync("citas.json", "utf-8"));
  citasCreadas.push(cita);
  
  fs.writeFileSync("citas.json", JSON.stringify(citasCreadas, null, 2));
};

const leerCitas = () => {
  const listadoCitas = fs.readFileSync("citas.json", "utf-8");
  console.log(JSON.parse(listadoCitas));
};

module.exports = { registrarCita, leerCitas };
