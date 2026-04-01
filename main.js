"use strict";
const GRID_SIZE = 30;
let snake = [];
let direction = { x: 1, y: 0 };
let nextDirection = { x: 1, y: 0 };
let food = null;
let score = 0;
let speed = 200;
let gameInterval = null;
let isRunning = false;
let isPaused = false;

const board = document.getElementById('gameBoard');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');
const pauseBtn = document.getElementById('pauseBtn');
const scoreEl = document.getElementById('score');

function initBoard(){
  board.innerHTML = '';
  board.style.gridTemplateColumns = `repeat(${GRID_SIZE}, 1fr)`;
  board.style.gridTemplateRows = `repeat(${GRID_SIZE}, 1fr)`;
  for(let y=0;y<GRID_SIZE;y++){
    for(let x=0;x<GRID_SIZE;x++){
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.x = x;
      cell.dataset.y = y;
      board.appendChild(cell);
    }
  }
}

function setScore(v){ score = v; scoreEl.textContent = `Score: ${score}`; }

function startGame(){
  clearInterval(gameInterval);
  snake = [{ x:2,y:0 },{ x:1,y:0 },{ x:0,y:0 }];
  direction = { x:1,y:0 };
  nextDirection = { x:1,y:0 };
  speed = 200;
  isRunning = true;
  isPaused = false;
  startBtn.disabled = true;
  pauseBtn.disabled = false;
  pauseBtn.textContent = 'Pause';
  setScore(0);
  food = randomFood();
  draw();
  gameInterval = setInterval(gameLoop, speed);
}

function togglePause(){
  if(!isRunning) return;
  if(isPaused){
    isPaused = false;
    pauseBtn.textContent = 'Pause';
    gameInterval = setInterval(gameLoop, speed);
  } else {
    isPaused = true;
    pauseBtn.textContent = 'Resume';
    clearInterval(gameInterval);
  }
}

function gameLoop(){
  if(isPaused) return;
  update();
  draw();
}

function update(){
  const head = snake[0];
  const newHead = { x: head.x + nextDirection.x, y: head.y + nextDirection.y };
  newHead.x = wrapPosition(newHead.x);
  newHead.y = wrapPosition(newHead.y);

  if(isCollision(newHead)){
    clearInterval(gameInterval);
    isRunning = false;
    startBtn.disabled = false;
    pauseBtn.disabled = true;
    alert('Game Over');
    return;
  }

  snake.unshift(newHead);

  if(newHead.x === food.x && newHead.y === food.y){
    setScore(score + 1);
    speed = Math.max(10, speed - 2);
    clearInterval(gameInterval);
    gameInterval = setInterval(gameLoop, speed);
    food = randomFood();
  } else {
    snake.pop();
  }

  direction = { ...nextDirection };
}

function wrapPosition(n){
  if(n < 0) return GRID_SIZE - 1;
  if(n >= GRID_SIZE) return 0;
  return n;
}

function isCollision(pos){
  return snake.some(s => s.x === pos.x && s.y === pos.y);
}

function randomFood(){
  // avoid spawning on snake
  while(true){
    const x = Math.floor(Math.random() * GRID_SIZE);
    const y = Math.floor(Math.random() * GRID_SIZE);
    if(!snake.some(s => s.x === x && s.y === y)) return { x, y };
  }
}

function draw(){
  document.querySelectorAll('.cell').forEach(c => { c.classList.remove('snake','food'); });
  if(food){
    const f = getCell(food.x, food.y);
    if(f) f.classList.add('food');
  }
  snake.forEach(seg => {
    const c = getCell(seg.x, seg.y);
    if(c) c.classList.add('snake');
  });
}

function getCell(x,y){
  return board.querySelector(`.cell[data-x="${x}"][data-y="${y}"]`);
}

window.addEventListener('keydown', e => {
  const map = {
    ArrowUp: { x:0,y:-1 },
    ArrowDown: { x:0,y:1 },
    ArrowLeft: { x:-1,y:0 },
    ArrowRight: { x:1,y:0 }
  };
  if(!map[e.key]) return;
  const nd = map[e.key];
  // prevent reversing
  if(nd.x === -direction.x && nd.y === -direction.y) return;
  nextDirection = nd;
});

startBtn.addEventListener('click', startGame);
pauseBtn.addEventListener('click', togglePause);
restartBtn.addEventListener('click', startGame);

initBoard();
setScore(0);
