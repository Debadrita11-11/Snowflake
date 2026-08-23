// =======================================
// AUDIO SNOWFLAKE
//
// Fixed skeleton
// Fixed center
// Fixed main arms
//
// Sound ONLY expands:
// - branch nodes
// - secondary branches
// - tiny crystals
// - flower tips
//
// =======================================


let stars = [];


// =======================================
// SETUP
// =======================================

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


// =======================================
// STATIC UNIVERSE
// =======================================

function createStars() {

  stars = [];


  randomSeed(2468);


  let starCount =
    floor(
      min(
        180,
        width * height / 7000
      )
    );


  for (
    let i = 0;
    i < starCount;
    i++
  ) {

    stars.push({

      x:
        random(width),

      y:
        random(height),

      size:
        random(
          0.4,
          1.5
        ),

      alpha:
        random(
          20,
          90
        ),

      shade:
        random()

    });

  }
}


// =======================================
// DRAW LOOP
// =======================================

function draw() {

  // Jet black
  background(0);


  drawStars();


  analyzeAudio();


  push();


  translate(
    width / 2,
    height / 2 + 25
  );


  drawSnowflake();


  pop();


  updateMeter();
}


// =======================================
// STARS
// =======================================

function drawStars() {

  noStroke();


  for (
    let star of stars
  ) {

    if (
      star.shade < 0.72
    ) {

      fill(
        255,
        255,
        255,
        star.alpha
      );

    } else if (
      star.shade < 0.87
    ) {

      fill(
        190,
        120,
        255,
        star.alpha
      );

    } else {

      fill(
        255,
        120,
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


// =======================================
// MAIN SNOWFLAKE
// =======================================

function drawSnowflake() {

  // Main arm stays CONSTANT
  const MAIN_ARM_LENGTH =
    min(
      250,
      min(width, height) * 0.28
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


// =======================================
// ONE FIXED ARM
// =======================================

function drawArm(
  armLength,
  armIndex
) {

  // Thin main arm

  drawingContext.shadowBlur =
    4;


  drawingContext.shadowColor =
    "rgba(210, 120, 255, 0.5)";


  stroke(
    245,
    225,
    255,
    220
  );


  strokeWeight(
    0.65
  );


  line(
    0,
    0,
    0,
    -armLength
  );


  // Node positions scale
  // according to arm length

  const ratios = [
    0.18,
    0.33,
    0.48,
    0.63,
    0.78
  ];


  for (
    let i = 0;
    i < ratios.length;
    i++
  ) {

    drawNode(
      armLength * ratios[i],
      i,
      armIndex
    );
  }


  // Large flower at the end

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


// =======================================
// AUDIO-REACTIVE NODE
// =======================================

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


  // ===================================
  // FIXED RESTING SIZE
  // ===================================

  let baseLength =
    24 +
    nodeIndex * 5;


  // ===================================
  // HUGE AUDIO EXPANSION
  // ===================================

  let soundGrowth =
    midLevel *
    (
      90 +
      nodeIndex * 25
    );


  let nodeLength =
    baseLength +
    soundGrowth;


  // Nodes also open wider

  let angle =
    38 +
    midLevel * 20;


  // Alternate pink / purple

  let pink =
    (
      nodeIndex +
      armIndex
    ) % 2 === 0;


  if (pink) {

    stroke(
      255,
      125,
      220,
      220
    );

  } else {

    stroke(
      190,
      120,
      255,
      220
    );
  }


  strokeWeight(
    0.58
  );


  // ================================
  // LEFT NODE
  // ================================

  push();


  rotate(
    -angle
  );


  drawGrowingNodeBranch(
    nodeLength,
    -1,
    nodeIndex
  );


  pop();


  // ================================
  // RIGHT NODE
  // ================================

  push();


  rotate(
    angle
  );


  drawGrowingNodeBranch(
    nodeLength,
    1,
    nodeIndex
  );


  pop();


  // ================================
  // NODE DOT
  // ================================

  drawingContext.shadowBlur =
    5 +
    volumeLevel * 10;


  drawingContext.shadowColor =
    "rgba(255, 130, 235, 0.8)";


  noStroke();


  fill(
    255,
    220,
    250,
    205
  );


  let dotSize =
    2 +
    volumeLevel * 2.6;


  circle(
    0,
    0,
    dotSize
  );


  drawingContext.shadowBlur =
    0;


  pop();
}


// =======================================
// BIG SIDE BRANCH
// =======================================

function drawGrowingNodeBranch(
  branchLength,
  direction,
  nodeIndex
) {

  // Main side line

  line(
    0,
    0,
    0,
    -branchLength
  );


  // More little nodes
  const positions = [
    0.25,
    0.43,
    0.61,
    0.78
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


    let baseDetail =
      5 +
      i * 1.5;


    // Strong treble expansion

    let soundDetail =
      trebleLevel *
      (
        26 +
        nodeIndex * 7 +
        i * 5
      );


    let detailLength =
      baseDetail +
      soundDetail;


    rotate(
      direction *
      (
        34 +
        i * 6
      )
    );


    stroke(
      255,
      190,
      240,
      205
    );


    strokeWeight(
      0.42
    );


    line(
      0,
      0,
      0,
      -detailLength
    );


    // Secondary branch

    if (
      trebleLevel >
      0.04
    ) {

      push();


      translate(
        0,
        -detailLength * 0.58
      );


      rotate(
        direction * 40
      );


      let secondDetail =
        4 +
        trebleLevel *
        (
          16 +
          nodeIndex * 4
        );


      stroke(
        210,
        150,
        255,
        185
      );


      strokeWeight(
        0.36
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


  // Flower at branch tip

  push();


  translate(
    0,
    -branchLength
  );


  drawMiniFlowerLarge(
    direction,
    nodeIndex
  );


  pop();
}


// =======================================
// FLOWER ON NODE TIP
// =======================================

function drawMiniFlowerLarge(
  direction,
  nodeIndex
) {

  let basePetal =
    5;


  let soundPetal =
    trebleLevel *
    (
      22 +
      nodeIndex * 5
    );


  let petalLength =
    basePetal +
    soundPetal;


  drawingContext.shadowBlur =
    4 +
    volumeLevel * 10;


  drawingContext.shadowColor =
    "rgba(230, 110, 255, 0.75)";


  stroke(
    245,
    185,
    255,
    210
  );


  strokeWeight(
    0.38
  );


  // central petal

  line(
    0,
    0,
    0,
    -petalLength
  );


  // flower petals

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
      i * 21
    );


    let length =
      petalLength *
      (
        1 -
        abs(i) * 0.11
      );


    if (
      i % 2 === 0
    ) {

      stroke(
        190,
        125,
        255,
        205
      );

    } else {

      stroke(
        255,
        135,
        220,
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
    220,
    250,
    200
  );


  circle(
    0,
    0,
    2
  );


  drawingContext.shadowBlur =
    0;
}


// =======================================
// LARGE FLOWER AT MAIN ARM END
// =======================================

function drawFlowerTip() {

  // Fixed base flower

  let basePetal =
    30;


  // Sound blooms it a lot

  let bloom =
    midLevel * 32 +
    trebleLevel * 36;


  let petalLength =
    basePetal +
    bloom;


  drawingContext.shadowBlur =
    7 +
    volumeLevel * 14;


  drawingContext.shadowColor =
    "rgba(255, 100, 220, 0.8)";


  // Long center

  stroke(
    255,
    225,
    250,
    230
  );


  strokeWeight(
    0.5
  );


  line(
    0,
    0,
    0,
    -(petalLength + 18)
  );


  // 7 petals

  for (
    let i = -3;
    i <= 3;
    i++
  ) {

    push();


    rotate(
      i * 17
    );


    let length =
      petalLength *
      (
        1 -
        abs(i) * 0.075
      );


    if (
      i % 2 === 0
    ) {

      stroke(
        190,
        120,
        255,
        225
      );

    } else {

      stroke(
        255,
        125,
        215,
        225
      );
    }


    strokeWeight(
      0.46
    );


    line(
      0,
      0,
      0,
      -length
    );


    // Forks at every petal end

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
      -9 -
      trebleLevel * 15
    );


    pop();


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
      -9 -
      trebleLevel * 15
    );


    pop();


    pop();
  }


  noStroke();


  fill(
    255,
    220,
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


// =======================================
// FIXED CENTER
// =======================================

function drawCenter() {

  const outerRadius =
    22;


  const innerRadius =
    11;


  drawingContext.shadowBlur =
    6;


  drawingContext.shadowColor =
    "rgba(205, 110, 255, 0.65)";


  noFill();


  stroke(
    220,
    160,
    255,
    215
  );


  strokeWeight(
    0.55
  );


  drawHexagon(
    outerRadius
  );


  stroke(
    255,
    160,
    225,
    215
  );


  drawHexagon(
    innerRadius
  );


  for (
    let i = 0;
    i < 6;
    i++
  ) {

    let angle =
      i * 60 -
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
    225
  );


  circle(
    0,
    0,
    4
  );


  drawingContext.shadowBlur =
    0;
}


// =======================================
// HEXAGON
// =======================================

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
      i * 60 -
      90;


    vertex(
      cos(angle) * radius,
      sin(angle) * radius
    );
  }


  endShape(CLOSE);
}


// =======================================
// AUDIO METER
// =======================================

function updateMeter() {

  const meter =
    document.getElementById(
      "meterFill"
    );


  if (meter) {

    meter.style.width =
      (
        volumeLevel *
        100
      ) +
      "%";
  }
}


// =======================================
// RESIZE
// =======================================

function windowResized() {

  resizeCanvas(
    windowWidth,
    windowHeight
  );


  createStars();
}