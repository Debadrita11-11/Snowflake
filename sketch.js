// ==========================================
// AUDIO SNOWFLAKE
//
// Fixed center
// Fixed main skeleton
// No rotation
// No automatic movement
//
// Sound grows:
// - node branches
// - secondary crystals
// - flowers
// - tiny petals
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


  angleMode(
    DEGREES
  );


  strokeCap(
    ROUND
  );


  strokeJoin(
    ROUND
  );


  pixelDensity(
    1
  );


  createStars();

}


// ==========================================
// STATIC UNIVERSE
// ==========================================

function createStars() {

  stars = [];


  randomSeed(
    2468
  );


  let starCount =
    floor(
      min(
        190,
        width * height / 6500
      )
    );


  for (
    let i = 0;
    i < starCount;
    i++
  ) {

    stars.push({

      x:
        random(
          width
        ),

      y:
        random(
          height
        ),

      size:
        random(
          0.35,
          1.4
        ),

      alpha:
        random(
          18,
          85
        ),

      shade:
        random()

    });

  }

}


// ==========================================
// DRAW LOOP
// ==========================================

function draw() {

  // Pure jet black
  background(
    0
  );


  drawStars();


  analyzeAudio();


  push();


  translate(
    width / 2,
    height / 2 + 35
  );


  drawSnowflake();


  pop();


  updateMeter();

}


// ==========================================
// STATIC STARS
// ==========================================

function drawStars() {

  noStroke();


  for (
    let star of stars
  ) {

    if (
      star.shade <
      0.72
    ) {

      fill(
        255,
        255,
        255,
        star.alpha
      );

    }

    else if (
      star.shade <
      0.88
    ) {

      fill(
        185,
        120,
        255,
        star.alpha
      );

    }

    else {

      fill(
        255,
        115,
        215,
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
// MAIN SNOWFLAKE
// ==========================================

function drawSnowflake() {

  // Main arm length stays CONSTANT

  const MAIN_ARM_LENGTH =
    min(
      250,
      min(
        width,
        height
      ) * 0.28
    );


  for (
    let i = 0;
    i < 6;
    i++
  ) {

    push();


    rotate(
      i * 60
    );


    drawArm(
      MAIN_ARM_LENGTH,
      i
    );


    pop();

  }


  drawCenter();

}


// ==========================================
// FIXED MAIN ARM
// ==========================================

function drawArm(
  armLength,
  armIndex
) {

  // Thin soft outer glow

  drawingContext.shadowBlur =
    5;


  drawingContext.shadowColor =
    "rgba(210, 110, 255, 0.55)";


  stroke(
    205,
    120,
    255,
    130
  );


  strokeWeight(
    1.5
  );


  line(
    0,
    0,
    0,
    -armLength
  );


  // Delicate white core

  stroke(
    250,
    225,
    255,
    230
  );


  strokeWeight(
    0.58
  );


  line(
    0,
    0,
    0,
    -armLength
  );


  // Fixed node positions

  const nodeRatios = [
    0.17,
    0.31,
    0.45,
    0.59,
    0.73
  ];


  for (
    let i = 0;
    i < nodeRatios.length;
    i++
  ) {

    drawNode(
      armLength *
      nodeRatios[i],

      i,

      armIndex
    );

  }


  // Large flower ending

  push();


  translate(
    0,
    -armLength
  );


  drawFlowerTip();


  pop();


  drawingContext.shadowBlur =
    0;

}


// ==========================================
// AUDIO-REACTIVE NODE
// ==========================================

function drawNode(
  distance,
  nodeIndex,
  armIndex
) {

  push();


  translate(
    0,
    -distance
  );


  // ========================================
  // RESTING NODE SIZE
  // ========================================

  let baseLength =
    22 +
    nodeIndex *
    5;


  // ========================================
  // SOUND EXPANSION
  //
  // Main snowflake DOES NOT change size.
  // Only these node branches expand.
  // ========================================

  let soundGrowth =
    midLevel *
    (
      105 +
      nodeIndex *
      28
    );


  let nodeLength =
    baseLength +
    soundGrowth;


  // Opens wider with sound

  let branchAngle =
    37 +
    midLevel *
    20;


  let pink =
    (
      nodeIndex +
      armIndex
    ) % 2 === 0;


  if (
    pink
  ) {

    stroke(
      255,
      120,
      220,
      220
    );

  }

  else {

    stroke(
      185,
      115,
      255,
      220
    );

  }


  strokeWeight(
    0.52
  );


  // ========================================
  // LEFT
  // ========================================

  push();


  rotate(
    -branchAngle
  );


  drawGrowingBranch(
    nodeLength,
    -1,
    nodeIndex
  );


  pop();


  // ========================================
  // RIGHT
  // ========================================

  push();


  rotate(
    branchAngle
  );


  drawGrowingBranch(
    nodeLength,
    1,
    nodeIndex
  );


  pop();


  // ========================================
  // NODE JEWEL
  // ========================================

  drawingContext.shadowBlur =
    5 +
    volumeLevel *
    12;


  drawingContext.shadowColor =
    "rgba(255, 130, 235, 0.8)";


  noStroke();


  fill(
    255,
    220,
    250,
    210
  );


  circle(
    0,
    0,
    2.1 +
    volumeLevel *
    2.6
  );


  drawingContext.shadowBlur =
    0;


  pop();

}


// ==========================================
// LARGE NODE BRANCH
// ==========================================

function drawGrowingBranch(
  branchLength,
  direction,
  nodeIndex
) {

  // Main branch

  line(
    0,
    0,
    0,
    -branchLength
  );


  // Sub-node positions

  const positions = [
    0.23,
    0.40,
    0.57,
    0.73,
    0.86
  ];


  for (
    let i = 0;
    i < positions.length;
    i++
  ) {

    push();


    translate(
      0,
      -branchLength *
      positions[i]
    );


    // Resting tiny branch

    let baseDetail =
      4 +
      i *
      1.4;


    // Treble grows tiny crystal details

    let soundDetail =
      trebleLevel *
      (
        30 +
        nodeIndex *
        7 +
        i *
        6
      );


    let detailLength =
      baseDetail +
      soundDetail;


    rotate(
      direction *
      (
        33 +
        i *
        5
      )
    );


    stroke(
      255,
      190,
      240,
      205
    );


    strokeWeight(
      0.38
    );


    line(
      0,
      0,
      0,
      -detailLength
    );


    // ======================================
    // SECONDARY PETAL
    // ======================================

    if (
      trebleLevel >
      0.03
    ) {

      push();


      translate(
        0,
        -detailLength *
        0.58
      );


      rotate(
        direction *
        40
      );


      let secondDetail =
        4 +
        trebleLevel *
        (
          18 +
          nodeIndex *
          4
        );


      stroke(
        205,
        145,
        255,
        185
      );


      strokeWeight(
        0.32
      );


      line(
        0,
        0,
        0,
        -secondDetail
      );


      pop();

    }


    pop();

  }


  // Flower at node end

  push();


  translate(
    0,
    -branchLength
  );


  drawMiniFlower(
    nodeIndex
  );


  pop();

}


// ==========================================
// FLOWER ON NODE END
// ==========================================

function drawMiniFlower(
  nodeIndex
) {

  let basePetal =
    5;


  let bloom =
    trebleLevel *
    (
      26 +
      nodeIndex *
      6
    );


  let petalLength =
    basePetal +
    bloom;


  drawingContext.shadowBlur =
    4 +
    volumeLevel *
    10;


  drawingContext.shadowColor =
    "rgba(230, 100, 255, 0.7)";


  // center petal

  stroke(
    250,
    205,
    255,
    215
  );


  strokeWeight(
    0.34
  );


  line(
    0,
    0,
    0,
    -petalLength
  );


  // four side petals

  for (
    let i = -2;
    i <= 2;
    i++
  ) {

    if (
      i === 0
    ) {

      continue;

    }


    push();


    rotate(
      i *
      20
    );


    let length =
      petalLength *
      (
        1 -
        abs(i) *
        0.1
      );


    if (
      i % 2 === 0
    ) {

      stroke(
        185,
        120,
        255,
        205
      );

    }

    else {

      stroke(
        255,
        125,
        215,
        205
      );

    }


    line(
      0,
      0,
      0,
      -length
    );


    pop();

  }


  noStroke();


  fill(
    255,
    225,
    250,
    205
  );


  circle(
    0,
    0,
    2
  );


  drawingContext.shadowBlur =
    0;

}


// ==========================================
// LARGE FLOWER AT MAIN ARM END
// ==========================================

function drawFlowerTip() {

  // Fixed flower always present

  let basePetal =
    34;


  // Flower blooms more with sound

  let bloom =
    midLevel *
    35 +
    trebleLevel *
    42;


  let petalLength =
    basePetal +
    bloom;


  drawingContext.shadowBlur =
    8 +
    volumeLevel *
    15;


  drawingContext.shadowColor =
    "rgba(255, 95, 220, 0.8)";


  // Long center spike

  stroke(
    255,
    230,
    250,
    235
  );


  strokeWeight(
    0.42
  );


  line(
    0,
    0,
    0,
    -(
      petalLength +
      20
    )
  );


  // Seven flower petals

  for (
    let i = -3;
    i <= 3;
    i++
  ) {

    push();


    rotate(
      i *
      17
    );


    let length =
      petalLength *
      (
        1 -
        abs(i) *
        0.07
      );


    if (
      i % 2 === 0
    ) {

      stroke(
        185,
        115,
        255,
        225
      );

    }

    else {

      stroke(
        255,
        120,
        215,
        225
      );

    }


    strokeWeight(
      0.4
    );


    line(
      0,
      0,
      0,
      -length
    );


    // Fork left

    push();


    translate(
      0,
      -length
    );


    rotate(
      -28
    );


    line(
      0,
      0,
      0,
      -(
        9 +
        trebleLevel *
        18
      )
    );


    pop();


    // Fork right

    push();


    translate(
      0,
      -length
    );


    rotate(
      28
    );


    line(
      0,
      0,
      0,
      -(
        9 +
        trebleLevel *
        18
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
    3
  );


  drawingContext.shadowBlur =
    0;

}


// ==========================================
// FIXED CENTER
// ==========================================

function drawCenter() {

  // NEVER changes with sound

  const outerRadius =
    22;


  const innerRadius =
    11;


  drawingContext.shadowBlur =
    7;


  drawingContext.shadowColor =
    "rgba(200, 105, 255, 0.65)";


  noFill();


  stroke(
    215,
    155,
    255,
    215
  );


  strokeWeight(
    0.5
  );


  drawHexagon(
    outerRadius
  );


  stroke(
    255,
    155,
    225,
    215
  );


  drawHexagon(
    innerRadius
  );


  // Inner geometry

  for (
    let i = 0;
    i < 6;
    i++
  ) {

    let angle =
      i *
      60 -
      90;


    line(

      cos(angle) *
      innerRadius,

      sin(angle) *
      innerRadius,

      cos(angle) *
      outerRadius,

      sin(angle) *
      outerRadius

    );

  }


  noStroke();


  fill(
    255,
    235,
    250,
    230
  );


  circle(
    0,
    0,
    4
  );


  drawingContext.shadowBlur =
    0;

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
      i *
      60 -
      90;


    vertex(

      cos(angle) *
      radius,

      sin(angle) *
      radius

    );

  }


  endShape(
    CLOSE
  );

}


// ==========================================
// AUDIO METER
// ==========================================

function updateMeter() {

  const meter =
    document.getElementById(
      "meterFill"
    );


  if (
    meter
  ) {

    meter.style.width =
      (
        volumeLevel *
        100
      ) +
      "%";

  }

}


// ==========================================
// SAVE SNOWFLAKE
// ==========================================

function saveSnowflake() {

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
  () => {

    const saveButton =
      document.getElementById(
        "saveButton"
      );


    if (
      saveButton
    ) {

      saveButton.addEventListener(
        "click",
        saveSnowflake
      );

    }

  }
);


// ==========================================
// RESPONSIVE RESIZE
// ==========================================

function windowResized() {

  resizeCanvas(
    windowWidth,
    windowHeight
  );


  createStars();

}