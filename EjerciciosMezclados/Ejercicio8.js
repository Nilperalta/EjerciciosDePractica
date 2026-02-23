
const estudiantes = [
  { nombre: "Ana", nota: 8 },
  { nombre: "Luis", nota: 5 },
  { nombre: "Carlos", nota: 9 },
  { nombre: "María", nota: 6 }
];

//Primera forma
const estudiantesFiltro = estudiantes.filter(estudiante => estudiante.nota >=7)
const estudiantesMayus = estudiantesFiltro.map(estudiante => estudiante.nombre.toUpperCase())

console.log(estudiantesFiltro);
console.log(estudiantesMayus);
