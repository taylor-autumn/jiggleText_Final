let amplitude = 0;
velocity = 0.25;
damping = 0.97;

let jigFont, flick, unflick, currentHand;
let jiggle1one = [], jiggle1two=[];
let r = 2;
let angle = 0;
let size=130;

function preload() {
  jigFont = loadFont('chill.ttf');
  flick=loadImage("flick.png");
  unFlick=loadImage("unFlick.png");
}

function setup() {
  createCanvas(550, 250);
  textAlign(CENTER, CENTER);
  background("purple");
  currentHand=unFlick;

  jiggle1one = jigFont.textToPoints('Jiggle', 200, 140, size, { sampleFactor:  0.3 });

  jiggle1two = jigFont.textToPoints('Jiggle', 202, 140, size, { sampleFactor:  0.3 });

  
}

function draw(){
  background("rgb(123,156,111)");

  if (amplitude > 0.01) {
    angle += velocity;
    amplitude *= damping; 
  } else {
    amplitude = 0;
  }

  for (let i=0; i<jiggle1one.length; i++){
    noStroke();

    let offset1 = amplitude * sin(angle + i*12);
    let offset2 = amplitude * cos(angle + i*12);

    ellipse(jiggle1one[i].x + offset1, jiggle1one[i].y, 1, 8);
    ellipse(jiggle1two[i].x + offset2, jiggle1two[i].y, 1, 8);
  }

  push();
  scale(0.08);
  translate(currentHand.width, 0);
  scale(-1, 1);
  image(currentHand, 50, 150);
  pop();
}

function mousePressed(){
  currentHand=flick;
}

function mouseReleased(){
  currentHand = unFlick;

  amplitude = 15;
  velocity = 0.4;
}
