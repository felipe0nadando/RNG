// agarrar cosas htmml
const cardsEl = document.getElementById("cards");
const sortedEl = document.querySelector(".sorted");
const remainingEl = document.getElementById("remaining");
const attemptsEl = document.getElementById("attempts");
const timerEl = document.getElementById("timer");
const messageEl = document.getElementById("message");
const newBtn = document.getElementById("newBtn");
const diffButtons = document.querySelectorAll(".dificultades button");

// variables del juego
let numbers = [], sorted = [], remaining = 0, attempts = 0;
let startTime = null, timerInterval = null, finished = false;
let currentCount = 12; // cuantos numeros empieza

// funcion para sacar un numero aleatorio entre a y b
function randInt(a,b){ return Math.floor(Math.random()*(b-a+1))+a; }

// funcion para sacar nnumeros unicos aleatorios entre min y max
function uniqueRandoms(n,min=1,max=100){
  const set = new Set();
  while(set.size < n) set.add(randInt(min,max));
  return Array.from(set);
}

// funcion que inicia el juego
function startGame(){
  finished = false; // el juego no termino
  sorted = []; // lista ordenada vacia
  attempts = 0; attemptsEl.textContent = 0; // intentos reseteados

  numbers = uniqueRandoms(currentCount,1,100); // rng XD
  remaining = numbers.length; remainingEl.textContent = remaining; // actualizamos restantes
  sortedEl.innerHTML = ""; // limpio la lista ordenada
  messageEl.textContent = ""; // limpio mensaje
  renderCards(); // dibuja las cartas

  // iniciar tiempo
  startTime = performance.now();
  if(timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(()=>{
    if(!finished){
      timerEl.textContent = ((performance.now()-startTime)/1000).toFixed(1)+"s";
    }
  },100);
}

// funcion cartas en pantalla
function renderCards(){
  cardsEl.innerHTML = "";
  numbers.forEach(val=>{
    if(val === null) return; // si ya se uso, no dibuja
    const div = document.createElement("div");
    div.className = "card";
    div.textContent = val;

    // click en la carta
    div.addEventListener("click",()=>handleClick(val,div));
    cardsEl.appendChild(div);
  });
}

// funcion que maneja cuando clickeas una carta
function handleClick(val,div){
  if(finished) return; // si ya termino, no hace nada
  const min = Math.min(...numbers.filter(n=>n!==null)); // minimo restante
  attempts++; attemptsEl.textContent = attempts; // sumo intento

  if(val === min){ // si acerto
    div.classList.add("correct"); // carta verde
    sorted.push(val); // agrego a la lista ordenada
    numbers[numbers.indexOf(val)] = null; // marco como usado
    remaining--; remainingEl.textContent = remaining; // resto uno
    sortedEl.innerHTML = sorted.join(" "); // muestro lista
    if(remaining === 0) win(); // si se termino gana
  } else { // si fallo
    div.classList.add("wrong"); // carta roja
    lose(val,min);
  }
}

// funcion ganas
function win(){
  finished = true;
  messageEl.textContent = `¡ganaste en ${((performance.now()-startTime)/1000).toFixed(1)}s con ${attempts} intentos!`;
  clearInterval(timerInterval); // paro el tiempo
}

// funcion perdes
function lose(chosen,expected){
  finished = true;
  messageEl.textContent = `elegiste ${chosen}, el minimo era ${expected}.`;
  clearInterval(timerInterval); // paro el tiempo
}

// jugador da click
newBtn.addEventListener("click", startGame); // boton nuevo juego

diffButtons.forEach(btn=>{
  btn.addEventListener("click",()=>{
    currentCount = +btn.dataset.count; // cambio dificultad
    startGame(); // inicio juego nuevo
  });
});

// iniciar juego automaticamente al cargar
startGame();
