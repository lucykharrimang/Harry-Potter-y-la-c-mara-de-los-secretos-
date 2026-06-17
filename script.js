let vidas = 3;
let nivel = 1;
let nombre = "";

const content = document.getElementById("content");

// inicio

inicio();

function inicio() {
    content.innerHTML = `
    <p>¿Cuál es tu nombre?</p>
    <input id="nombreInput" />
    <button onclick="guardarNombre()">Guardar</button>
    `
}

function guardarNombre(){
    nombre = document.getElementById("nombreInput").value;
    mostrarEstado(`Hola ${nombre}, tienes ${vidas} vidas. Buena suerte`);
    renderNivel();
}

function mostrarEstado(estado){
    return `<p>${estado}</p><p>Nivel: ${nivel} | Vidas: ${vidas}</p>`;
}
function renderNivel(){
    if (vidas <= 0) {
    gameOver();
    return;
    }
    //nivel 1 
    
    if (nivel === 1){
        content.innerHTML = `
        ${mostrarEstado(`Hola ${nombre}, tienes ${vidas} vidas. Buena suerte`)}
        <p>Te han aceptado en Hogawarts ¿Quieres entrar?</p>

        <button onclick="desicionHogwarts(true)">Sí</button>
        <button onclick="desicionHogwarts(false)">No</button>
        <img style="width: 100%" src="https://i.pinimg.com/736x/16/e8/21/16e8216fb9e0bee9e4b8a3c866f0ff47.jpg">
        `;
    }

    //nivel 2
    else if (nivel === 2){
        content.innerHTML = `
        ${mostrarEstado(`Estás en nivel ${nivel}`)}
        <p>Te encuentras una alumno petrificado, ¿Qué haces?</p>
        <button onclick="nivel2Accion('huir')">huir</button>
        <button onclick="nivel2Accion('observar')">observar</button>
        <img style="width: 100%" src="imgs/hogwarts.png">
        `;
    }

    //nivel 3
    else if (nivel === 3){
        content.innerHTML = `
        ${mostrarEstado(`Estás en nivel ${nivel}`)}
        <p>Tienes el diario de Tom Riddle, ¿Quieres leerlo o se lo das a Harry Potter?</p>
        <button onclick="nivel3Accion('leer')">leer</button>
        <button onclick="nivel3Accion('entregar')">Dar a Harry Potter</button>
        <img style="width: 100%" src="imgs/diariotomriddle.jpg">
        `;
    }

    //nivel 4
    else if (nivel === 4){
        content.innerHTML = `
        ${mostrarEstado(`Estás en nivel ${nivel}`)}
        <p>Ahora formas parte del equipo he investigas con Harry, Ron y Hermione. Descubren que el monstruo es un basilisco, te preguntan... ¿Lo enfrentamos o no hacemos nada?</p>

        <button onclick="nivel4Desicion('luchar')">Enfrentar al basilisco</button>
        <button onclick="nivel4Desicion('no hacer nada')">No hacer nada</button>

        <img style="width: 100%" src="imgs/quipo_harry.jpg">
        `;
    }

    //nivel 5
    else if (nivel === 5){
        content.innerHTML = `
        ${mostrarEstado(`Estás en nivel ${nivel}`)}
        <p>Están en la camara de los secretos pero van perdiendo. Albus Dumbledore envía su fenix con el gorro seleccionador, Harry duda un poco en que tanto puede ayudar el gorro... ¿Qué escoges?</p>

        <button onclick="nivel5Desicion('tomar')">Tomarlo</button>
        <button onclick="nivel5Desicion('dejar')">Dejarlo</button>

        <img style="width: 100%" src="imgs/fenix.jpg">
        `;
    }

       //nivel 6
    else if (nivel === 6){
        content.innerHTML = `
        ${mostrarEstado(`Estás en nivel ${nivel}`)}
        <p>El gorro seleccionador no hace nada, pero de repente aparece la espada de Godric Gryffindor, Harry la toma y logra vencer al basilisco, pero el diario de Tom Riddle sigue ahí... ¿Qué haces?</p>
        <button onclick="nivel6Desicion('destruir')">Destruirlo</button>
        <button onclick="nivel6Desicion('esconder')">Esconderlo</button>

        <img style="width: 100%" src="imgs/espada_godric.jpg">
        `;
    }

          //nivel 7
    else if (nivel === 7){
        content.innerHTML = `
        ${mostrarEstado(`Estás en nivel ${nivel}`)}
        <p>¡Feliciades! (literalmente cambiaste toda la historia jsjsjjsjs) te has vuelto un heroe junto con Harry y están más cerca de vencer a quién no debe de ser mencionado...</p>
        <button onclick="nivel7Desicion('celebrar')">Celebrar con Harry</button>
        <button onclick="nivel7Desicion('desbloquear final secreto')">Desbloquear el final secreto</button>

        <img style="width: 100%" src="imgs/harry_happy.jpg">
        `;
    }

    //victoria
    else if (nivel === 8){
        content.innerHTML = `
        <h2>¡Felicidades!</h2>
        <p>${nombre}, has completado toda la aventura.</p>
        <button onclick="location.reload()">Jugar otra vez</button>
        <img style="width: 100%" src="imgs/festejando.jpg">`;
    }
}

function gameOver(){
    content.innerHTML = `
    <h2>Game Over</h2>
    <p>${nombre}, se acabaron tus vidas. Llegaste al nivel ${nivel}.</p>
    <button onclick="location.reload()">Reiniciar</button>
    `;
} 

// Logica para el nivel 1
function desicionHogwarts(entra){
    // Lógica para decidir si entrar o no a Hogwarts
    if (entra){
        nivel++;
        content.innerHTML = `${mostrarEstado(`¡Has entrado a Hogwarts! Avanzas al nivel ${nivel}.`)}`;
    }
    else{
        vidas--;
        content.innerHTML = `${mostrarEstado(`¡No has entrado a Hogwarts! Pierdes una vida. Te quedan ${vidas}.`)}`;
    }

    renderNivel();
}

// Lógica para el nivel 2
function nivel2Accion(desicion){
    if (desicion === 'huir'){
        vidas--;
        mostrarAlerta("Te encontraste con Snape, te han expulsado de Hogwarts, pierdes una vida. Te quedan " + vidas);
    }
    else {
        nivel++;
        mostrarAlerta("¡Has observado bien! ¡Has encontrado el diario de Tom Riddle!, Avanzas al siguiente nivel");
    }
    renderNivel();
}

// Logica para el nivel 3
function nivel3Accion(act){
    if (act === 'leer'){
        vidas--;
        mostrarAlerta("Haz descubierto la verdad sobre Tom pero... te haz vuelto loco, pierdes una vida. Te quedan " + vidas);
    }
    else{
        nivel++;
        mostrarAlerta("Harry Potter te agradece por entregarle el diario (te vuelves parte del grupo), avanza al siguiente nivel");
    }

    renderNivel();
}

// Lógica nivel 4
function nivel4Desicion(opcion){
    if (opcion === 'luchar'){
        nivel++;
        vidas--;
        mostrarAlerta("El grupo está de acuerdo. Entran a la cámara de los secretos y enfrentan al basilisco pero van perdiendo, pierdes una vida. Te quedan " + vidas + ". ¡Avanzas al siguiente nivel!");
    }
    else{
        vidas--;
        mostrarAlerta("No hacen nada, el basilisco ataca a Hermione y la deja petrificada, pierdes una vida. Te quedan " + vidas);
    }

    renderNivel();
}

// Lógica nivel 5
function nivel5Desicion(opcion){
    if (opcion === 'tomar'){
        nivel++;
        mostrarAlerta("¡Buena decisión! Se han ganado la espada de Godric, con ella Harry logra vencer al basilisco y salvar a Hermione. ¡Felicidades! Avanzas al siguiente nivel");
    }
    else{
        vidas--;
        mostrarAlerta("Mala decisión, el gorro no hace nada y el grupo pierde contra el basilisco, pierdes una vida. Te quedan " + vidas);
    }

    renderNivel();
}

// Lógica nivel 6
function nivel6Desicion(opcion){
    if (opcion === 'destruir'){
        nivel++;
        mostrarAlerta("¡Bien hecho! Han destruido un Horcrux, el diario de Tom Riddle. Con esto logran vencer al basilisco y salvar a Hermione. ¡Felicidades! Avanzas al siguiente nivel");
    }
    else{
        vidas--;
        mostrarAlerta("¡Mal hecho! El diario de Tom sigue ahí y termina en las manos equivocadas, pierdes una vida. Te quedan " + vidas);
    }

    renderNivel();
}

// Lógica nivel 7
function nivel7Desicion(opcion){
    if (opcion === 'celebrar'){
        nivel++;
        mostrarAlerta("¡Perfect! Te has ganado el respeto de Harry y oficialmente eres parte del grupo. ¡Felicidades! Avanzas al siguiente nivel");
    }
    else{
        vidas--;
        mostrarAlerta("¡Celebración pronta! Todo era un sueño... lo siento... has perdido una vida. Te quedan " + vidas);
    }

    renderNivel();
}

function cerrarAlerta() {
    const overlay = document.querySelector('.overlay');
    const alerta = document.querySelector('.alert');
    if (overlay) overlay.remove();
    if (alerta) alerta.remove();
}

function mostrarAlerta(mensaje) {
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    document.body.appendChild(overlay);
    
    const alerta = document.createElement('div');
    alerta.className = 'alert';
    alerta.innerHTML = `
        <p>${mensaje}</p>
        <button onclick="cerrarAlerta()">Continuar</button>
    `;
    document.body.appendChild(alerta);
}
