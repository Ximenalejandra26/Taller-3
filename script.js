//Navegación web → Se usa Pila (Stack) porque necesitas ir hacia atrás o adelante, como en un historial.

//Atención en urgencias → Se usa Cola (Queue) porque los pacientes se atienden en orden de llegada (FIFO).

// 1. Navegación Web con PILA

class Pila {
    constructor() {
        this.items = [];
    }

    apilar(elemento) { // push
        this.items.push(elemento);
    }

    desapilar() { // pop
        return this.items.pop();
    }

    verUltimo() {
        return this.items[this.items.length - 1];
    }

    estaVacia() {
        return this.items.length === 0;
    }
}

let historialAtras = new Pila();
let historialAdelante = new Pila();
let paginaActual = "Inicio";

function visitarPagina(nuevaPagina) {
    historialAtras.apilar(paginaActual);
    paginaActual = nuevaPagina;
    historialAdelante = new Pila(); // limpiar historial hacia adelante
    console.log(`Visitando: ${paginaActual}`);
}

function retroceder() {
    if (!historialAtras.estaVacia()) {
        historialAdelante.apilar(paginaActual);
        paginaActual = historialAtras.desapilar();
        console.log(`Retrocediendo a: ${paginaActual}`);
    } else {
        console.log("No hay páginas atrás");
    }
}

function adelantar() {
    if (!historialAdelante.estaVacia()) {
        historialAtras.apilar(paginaActual);
        paginaActual = historialAdelante.desapilar();
        console.log(`Avanzando a: ${paginaActual}`);
    } else {
        console.log("No hay páginas adelante");
    }
}

  
visitarPagina("Página 1");
visitarPagina("Página 2");
retroceder();
adelantar();
