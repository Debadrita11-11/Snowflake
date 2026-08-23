// ==========================================
// AUDIO SNOWFLAKE VISUALIZER
// ==========================================
//
// IMPORTANT:
//
// The center DOES NOT move.
//
// The six main arms DO NOT rotate.
//
// The base snowflake DOES NOT scale.
//
// Sound only causes:
//
// • node branches to grow
// • crystal details to expand
// • flowers to bloom
// • tips to extend
// • glow to become stronger
//
// ==========================================


let stars = [];


// ==========================================
// SETUP
// ==========================================

function setup() {

  createCanvas(
    windowWidth,
    windowHeight
  );


  angleMode(DEGREES);

  strokeCap(ROUND);

  strokeJoin(ROUND);

  pixelDensity(1);


  createStars();
}


// ==========================================
// CREATE STATIC STARS
// ==========================================

function createStars() {

  stars = [];


  randomSeed(92741);


  let amount =
    floor(
      min(
        220,
        width * height / 5500
      )
    );


  for (
    let i = 0;
    i < amount;
    i++
  ) {

    stars.push({

      x:
        random(width),

      y:
        random(height),

      size:
        random(
          0.35,
          1.35
        ),

      alpha:
        random(
          15,
          75
        ),

      type:
        random()

    });

  }

}


// ==========================================
// DRAW
// ==========================================

function draw() {

  // JET BLACK

  background(0);


  // Universe

  drawUniverse();


  // Analyze microphone

  analyzeAudio();


  // ========================================
  // SNOWFLAKE
  // ========================================

  push();


  translate(
    width / 2,
    height / 2 + 40
  );


  drawSnowflake();


  pop();


  updateSoundMeter();
}


// ==========================================
// UNIVERSE
// ==========================================

function drawUniverse() {

  noStroke();


  for (
    let star of stars
  ) {

    if (
      star.type < 0.72
    ) {

      fill(
        255,
        255,
        255,
        star.alpha
      );

    }

    else if (
      star.type < 0.9
    ) {

      fill(
        190,
        125,
        255,
        star.alpha
      );

    }

    else {

      fill(
        255,
        120,
        220,
        star.alpha
      );

    }


    circle(
      star.x,
      star.y,
      star.size
    );

  }

}


// ==========================================
// SNOWFLAKE
// ==========================================

function drawSnowflake() {

  /*
     Constant base size.

     Sound does NOT change this.
  */

  let armLength =
    min(
      260,
      min(
        width,
        height
      ) * 0.29
    );


  // Six identical arms

  for (
    let arm = 0;
    arm < 6;
    arm++
  ) {

    push();


    rotate(
      arm * 60
    );


    drawMainArm(
      armLength,
      arm
    );


    pop();

  }


  drawCenter();
}


// ==========================================
// MAIN ARM
// ==========================================

function drawMainArm(
  length,
  armNumber
) {

  // ========================================
  // PURPLE GLOW
  // ========================================

  drawingContext.shadowBlur =
    4 +
    volumeLevel * 7;


  drawingContext.shadowColor =
    "rgba(205,100,255,0.65)";


  stroke(
    190,
    105,
    255,
    135
  );


  strokeWeight(1.35);


  line(
    0,
    0,
    0,
    -length
  );


  // ========================================
  // WHITE CRYSTAL CORE
  // ========================================

  stroke(
    255,
    225,
    255,
    215
  );


  strokeWeight(0.48);


  line(
    0,
    0,
    0,
    -length
  );


  // ========================================
  // FIXED NODE LOCATIONS
  // ========================================

  const nodes = [

    0.16,
    0.29,
    0.42,
    0.55,
    0.68,
    0.80

  ];


  for (
    let i = 0;
    i < nodes.length;
    i++
  ) {

    drawReactiveNode(

      length * nodes[i],

      i,

      armNumber

    );

  }


  // ========================================
  // LARGE END FLOWER
  // ========================================

  push();


  translate(
    0,
    -length
  );


  drawMainFlower();


  pop();


  drawingContext.shadowBlur = 0;
}


// ==========================================
// REACTIVE NODE
// ==========================================

function drawReactiveNode(
  distance,
  nodeIndex,
  armNumber
) {

  push();


  translate(
    0,
    -distance
  );


  /*
     Small branch always exists.

     Sound extends it.

     This is why the base snowflake remains
     visible even during silence.
  */

  let baseLength =
    20 +
    nodeIndex * 4.8;


  /*
     Mids create most of the branch expansion.
  */

  let soundGrowth =
    midLevel *
    (
      75 +
      nodeIndex * 23
    );


  /*
     Bass contributes a smaller expansion.
  */

  soundGrowth +=
    bassLevel *
    (
      20 +
      nodeIndex * 6
    );


  let branchLength =
    baseLength +
    soundGrowth;


  /*
     Branches also open slightly wider.
  */

  let branchAngle =
    36 +
    midLevel * 14;


  // Alternating purple / pink

  let usePink =
    (
      nodeIndex +
      armNumber
    ) % 2 === 0;


  if (usePink) {

    stroke(
      255,
      125,
      220,
      210
    );

  }

  else {

    stroke(
      185,
      120,
      255,
      215
    );

  }


  strokeWeight(0.48);


  // ========================================
  // LEFT BRANCH
  // ========================================

  push();


  rotate(
    -branchAngle
  );


  drawCrystalBranch(

    branchLength,

    -1,

    nodeIndex

  );


  pop();


  // ========================================
  // RIGHT BRANCH
  // ========================================

  push();


  rotate(
    branchAngle
  );


  drawCrystalBranch(

    branchLength,

    1,

    nodeIndex

  );


  pop();


  // ========================================
  // GLOWING NODE
  // ========================================

  drawingContext.shadowBlur =
    4 +
    volumeLevel * 12;


  drawingContext.shadowColor =
    "rgba(255,130,235,0.9)";


  noStroke();


  fill(
    255,
    225,
    250,
    220
  );


  circle(

    0,

    0,

    1.8 +
    volumeLevel * 2.5

  );


  drawingContext.shadowBlur = 0;


  pop();
}


// ==========================================
// CRYSTAL BRANCH
// ==========================================

function drawCrystalBranch(
  length,
  direction,
  nodeIndex
) {

  // Main thin branch

  line(
    0,
    0,
    0,
    -length
  );


  const detailPoints = [

    0.22,
    0.38,
    0.54,
    0.69,
    0.82

  ];


  for (
    let i = 0;
    i < detailPoints.length;
    i++
  ) {

    push();


    translate(

      0,

      -length *
      detailPoints[i]

    );


    /*
       Tiny crystal leaves.

       Treble causes these to grow.
    */

    let detailBase =
      3.5 +
      i * 1.2;


    let detailGrowth =
      trebleLevel *
      (
        19 +
        nodeIndex * 5 +
        i * 4
      );


    let detailLength =
      detailBase +
      detailGrowth;


    rotate(

      direction *
      (
        32 +
        i * 4
      )

    );


    stroke(
      255,
      180,
      240,
      205
    );


    strokeWeight(0.34);


    line(
      0,
      0,
      0,
      -detailLength
    );


    /*
       Secondary tiny crystal appears
       naturally as treble increases.
    */

    if (
      trebleLevel > 0.05
    ) {

      push();


      translate(

        0,

        -detailLength * 0.62

      );


      rotate(
        direction * 38
      );


      stroke(
        195,
        130,
        255,
        185
      );


      strokeWeight(0.28);


      let secondLength =
        2 +
        trebleLevel *
        (
          10 +
          nodeIndex * 3
        );


      line(
        0,
        0,
        0,
        -secondLength
      );


      pop();

    }


    pop();

  }


  // ========================================
  // FLOWER AT EACH NODE BRANCH END
  // ========================================

  push();


  translate(
    0,
    -length
  );


  drawSmallFlower(
    nodeIndex
  );


  pop();
}


// ==========================================
// SMALL FLOWERS
// ==========================================

function drawSmallFlower(
  nodeIndex
) {

  let restingPetal =
    4.5;


  let bloom =
    trebleLevel *
    (
      19 +
      nodeIndex * 4
    );


  let petal =
    restingPetal +
    bloom;


  drawingContext.shadowBlur =
    3 +
    volumeLevel * 8;


  drawingContext.shadowColor =
    "rgba(230,110,255,0.7)";


  strokeWeight(0.3);


  // Center petal

  stroke(
    255,
    215,
    250,
    220
  );


  line(
    0,
    0,
    0,
    -petal
  );


  // Side petals

  for (
    let i = -2;
    i <= 2;
    i++
  ) {

    if (i === 0) {
      continue;
    }


    push();


    rotate(
      i * 19
    );


    let currentPetal =
      petal *
      (
        1 -
        abs(i) * 0.08
      );


    if (
      i % 2 === 0
    ) {

      stroke(
        190,
        120,
        255,
        205
      );

    }

    else {

      stroke(
        255,
        125,
        220,
        205
      );

    }


    line(
      0,
      0,
      0,
      -currentPetal
    );


    pop();

  }


  noStroke();


  fill(
    255,
    230,
    255,
    220
  );


  circle(
    0,
    0,
    1.8
  );


  drawingContext.shadowBlur = 0;
}


// ==========================================
// MAIN FLOWER TIP
// ==========================================

function drawMainFlower() {

  /*
     Main flower exists permanently.
  */

  let basePetal =
    29;


  /*
     Sound blooms the flower.
  */

  let bloom =
    midLevel * 26 +
    trebleLevel * 32;


  let petal =
    basePetal +
    bloom;


  drawingContext.shadowBlur =
    6 +
    volumeLevel * 12;


  drawingContext.shadowColor =
    "rgba(255,100,220,0.8)";


  // ========================================
  // CENTER SPIKE
  // ========================================

  stroke(
    255,
    225,
    250,
    225
  );


  strokeWeight(0.38);


  line(
    0,
    0,
    0,
    -(petal + 16)
  );


  // ========================================
  // FLOWER FAN
  // ========================================

  for (
    let i = -3;
    i <= 3;
    i++
  ) {

    push();


    rotate(
      i * 16
    );


    let length =
      petal *
      (
        1 -
        abs(i) * 0.065
      );


    if (
      i % 2 === 0
    ) {

      stroke(
        185,
        115,
        255,
        220
      );

    }

    else {

      stroke(
        255,
        115,
        220,
        220
      );

    }


    strokeWeight(0.36);


    line(
      0,
      0,
      0,
      -length
    );


    // LEFT FORK

    push();


    translate(
      0,
      -length
    );


    rotate(-28);


    line(
      0,
      0,
      0,
      -(
        7 +
        trebleLevel * 13
      )
    );


    pop();


    // RIGHT FORK

    push();


    translate(
      0,
      -length
    );


    rotate(28);


    line(
      0,
      0,
      0,
      -(
        7 +
        trebleLevel * 13
      )
    );


    pop();


    pop();

  }


  noStroke();


  fill(
    255,
    225,
    250,
    225
  );


  circle(
    0,
    0,
    2.5
  );


  drawingContext.shadowBlur = 0;
}


// ==========================================
// FIXED CENTER CRYSTAL
// ==========================================

function drawCenter() {

  /*
     IMPORTANT:

     These values never use volumeLevel,
     bassLevel, midLevel or trebleLevel.

     Therefore the center remains perfectly
     still regardless of sound.
  */

  const outer =
    21;


  const inner =
    10;


  drawingContext.shadowBlur = 7;


  drawingContext.shadowColor =
    "rgba(205,100,255,0.65)";


  noFill();


  stroke(
    210,
    145,
    255,
    220
  );


  strokeWeight(0.48);


  drawHexagon(
    outer
  );


  stroke(
    255,
    145,
    225,
    215
  );


  drawHexagon(
    inner
  );


  // Internal crystal lines

  for (
    let i = 0;
    i < 6;
    i++
  ) {

    let angle =
      i * 60 - 90;


    line(

      cos(angle) * inner,

      sin(angle) * inner,

      cos(angle) * outer,

      sin(angle) * outer

    );

  }


  noStroke();


  fill(
    255,
    235,
    255,
    235
  );


  circle(
    0,
    0,
    3.5
  );


  drawingContext.shadowBlur = 0;
}


// ==========================================
// HEXAGON
// ==========================================

function drawHexagon(
  radius
) {

  beginShape();


  for (
    let i = 0;
    i < 6;
    i++
  ) {

    let angle =
      i * 60 - 90;


    vertex(

      cos(angle) * radius,

      sin(angle) * radius

    );

  }


  endShape(CLOSE);
}


// ==========================================
// SOUND METER
// ==========================================

function updateSoundMeter() {

  let meter =
    document.getElementById(
      "soundMeterFill"
    );


  if (meter) {

    let percentage =
      constrain(
        volumeLevel * 100,
        0,
        100
      );


    meter.style.width =
      percentage + "%";

  }

}


// ==========================================
// SAVE SNOWFLAKE
// ==========================================

function saveSnowflakeImage() {

  saveCanvas(
    "audio-snowflake",
    "png"
  );

}


// ==========================================
// SAVE BUTTON
// ==========================================

document.addEventListener(
  "DOMContentLoaded",
  function () {

    let saveButton =
      document.getElementById(
        "saveButton"
      );


    if (saveButton) {

      saveButton.addEventListener(
        "click",
        saveSnowflakeImage
      );

    }

  }
);


// ==========================================
// RESIZE
// ==========================================

function windowResized() {

  resizeCanvas(
    windowWidth,
    windowHeight
  );


  createStars();
}