let cantidadAlumnos = parseFloat(prompt("Ingrese la cantidad de alumnos del curso:"));

let notasCurso = 0; 

for (let i = 0; i < cantidadAlumnos; i++) {
    alert(`Ingresando notas para el Alumno ${i + 1}`);

    let nota1 = parseFloat(prompt("Ingrese la Nota 1 (25%):"));
    let nota2 = parseFloat(prompt("Ingrese la Nota 2 (35%):"));
    let nota3 = parseFloat(prompt("Ingrese la Nota 3 (40%):"));

    let promedioAlumno = (nota1 * 0.25) + (nota2 * 0.35) + (nota3 * 0.40);

   notasCurso += promedioAlumno; 
}
let promedioFinalCurso = notasCurso / cantidadAlumnos;

document.writeln(`<h2> Promedio Final del Curso</h2>`);
document.writeln(`El promedio final del curso, basado en ${cantidadAlumnos} alumnos, es: ${promedioFinalCurso.toFixed(1)}`);