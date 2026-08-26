//Arreglo de lineas de codigo que se van a ejecutar
const arrayRound = [
    "a = 1 + 2",
    "b = 3 + 4",
    "c = 5 + 6",
    "console.log('1 + 2')",
    "console.log('3 + 4')",
    "console.log('5 + 6')",
    "console.log(a)",
    "console.log(b)",
    "console.log(c)"
];

//funcion para elegir una linea de codigo aleatoria
function elegirLinea() {
    const indexRandom = Math.floor(Math.random() * arrayRound.length);
    return arrayRound[indexRandom];
}

//funcion para iniciar los procesos y crear la cola
function iniciarProceso(procesos) {
    let colaRobin = [];

    for (let i = 1; i <= procesos; i++) {
        let numLineas = Math.floor(Math.random() * 4) + 1;
        let lineaPro = [];

        for (let j = 0; j < numLineas; j++) {
            lineaPro.push(elegirLinea());
        }

        colaRobin.push({
            id: i,
            lineas: lineaPro
        });
    }

    return colaRobin;
}

//funcion para simular el algoritmo de planificacion Round Robin
function simulacionRobin(colaRobin) {
    while (colaRobin.length > 0) {

        // sale el primero
        let procesoActual = colaRobin.shift();

        console.log(`Proceso ${procesoActual.id}`);

        if (procesoActual.lineas.length > 0) {
            // Saco y ejecuto la primera linea de codigo
            let ejecutarLinea = procesoActual.lineas.shift();
            console.log(`Linea de Codigo: ${ejecutarLinea}`);

            // se manda a la cola
            colaRobin.push(procesoActual);
        } else {
            console.log("Terminado");
        }
    }
}

//const que recibe el numero de procesos a simular desde la terminal
const respuesta = process.argv[2];

//const que convierte la respuesta a un numero entero
const numPro = parseInt(respuesta);

//validacion para que el numero de procesos sea mayor a 0 y que sea un numero
if (isNaN(numPro) || numPro <= 0) {
    console.log("Por favor ingresa un numero valido de procesos :D");
} else {

    //inicio de la simulacion
    let procesos = iniciarProceso(numPro);
    simulacionRobin(procesos);
}