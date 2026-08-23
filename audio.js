// ==========================================
// AUDIO SNOWFLAKE
// MICROPHONE + FFT ANALYSIS
// ==========================================


let mic;
let amplitude;
let fft;

let microphoneStarted = false;


// Smoothed values
let volumeLevel = 0;
let bassLevel = 0;
let midLevel = 0;
let trebleLevel = 0;


// ==========================================
// START MICROPHONE
// ==========================================

async function startMicrophone() {

  const button =
    document.getElementById(
      "micButton"
    );

  try {

    await userStartAudio();

    mic =
      new p5.AudioIn();

    mic.start(

      () => {

        // --------------------------
        // AMPLITUDE
        // --------------------------

        amplitude =
          new p5.Amplitude();

        amplitude.setInput(
          mic
        );

        amplitude.smooth(
          0.1
        );


        // --------------------------
        // FFT
        // --------------------------

        fft =
          new p5.FFT(
            0.86,
            1024
          );

        fft.setInput(
          mic
        );


        microphoneStarted =
          true;


        if (button) {

          button.innerText =
            "MICROPHONE ACTIVE";

          button.classList.add(
            "active"
          );

          button.disabled =
            true;
        }


        console.log(
          "Microphone active."
        );

      },


      (error) => {

        console.error(
          "Microphone error:",
          error
        );

        if (button) {

          button.innerText =
            "MICROPHONE ERROR";
        }

      }

    );

  }

  catch (error) {

    console.error(
      "Could not start microphone:",
      error
    );

    if (button) {

      button.innerText =
        "ALLOW MICROPHONE";
    }

  }

}


// ==========================================
// AUDIO ANALYSIS
// ==========================================

function analyzeAudio() {

  if (
    !microphoneStarted ||
    !amplitude ||
    !fft
  ) {

    returnToSilence();

    return;

  }


  // ========================================
  // OVERALL VOLUME
  // ========================================

  let rawVolume =
    amplitude.getLevel();


  // Higher number = more sensitive
  let boostedVolume =
    rawVolume * 12;


  // Very low noise floor
  const noiseFloor =
    0.0007;


  if (
    boostedVolume <
    noiseFloor
  ) {

    boostedVolume =
      0;

  }


  let targetVolume =
    map(
      boostedVolume,
      noiseFloor,
      0.05,
      0,
      1,
      true
    );


  targetVolume =
    pow(
      targetVolume,
      0.42
    );


  // ========================================
  // FFT
  // ========================================

  fft.analyze();


  let bass =
    fft.getEnergy(
      40,
      250
    );


  let mids =
    fft.getEnergy(
      250,
      2500
    );


  let treble =
    fft.getEnergy(
      2500,
      10000
    );


  let targetBass =
    normalizeFrequency(
      bass,
      targetVolume
    );


  let targetMid =
    normalizeFrequency(
      mids,
      targetVolume
    );


  let targetTreble =
    normalizeFrequency(
      treble,
      targetVolume
    );


  // ========================================
  // SMOOTH RESPONSE
  // ========================================

  volumeLevel =
    smoothAudio(
      volumeLevel,
      targetVolume
    );


  bassLevel =
    smoothAudio(
      bassLevel,
      targetBass
    );


  midLevel =
    smoothAudio(
      midLevel,
      targetMid
    );


  trebleLevel =
    smoothAudio(
      trebleLevel,
      targetTreble
    );

}


// ==========================================
// NORMALIZE FREQUENCY
// ==========================================

function normalizeFrequency(
  energy,
  overallVolume
) {

  let value =
    map(
      energy,
      4,
      180,
      0,
      1,
      true
    );


  value =
    constrain(
      value,
      0,
      1
    );


  value *=
    pow(
      overallVolume,
      0.5
    );


  value =
    pow(
      value,
      0.55
    );


  return value;

}


// ==========================================
// AUDIO SMOOTHING
// ==========================================

function smoothAudio(
  current,
  target
) {

  // Faster attack
  if (
    target >
    current
  ) {

    return lerp(
      current,
      target,
      0.22
    );

  }


  // Slower release
  return lerp(
    current,
    target,
    0.065
  );

}


// ==========================================
// RETURN TO RESTING SHAPE
// ==========================================

function returnToSilence() {

  volumeLevel =
    lerp(
      volumeLevel,
      0,
      0.08
    );


  bassLevel =
    lerp(
      bassLevel,
      0,
      0.08
    );


  midLevel =
    lerp(
      midLevel,
      0,
      0.08
    );


  trebleLevel =
    lerp(
      trebleLevel,
      0,
      0.08
    );

}


// ==========================================
// BUTTON SETUP
// ==========================================

document.addEventListener(
  "DOMContentLoaded",
  () => {

    const button =
      document.getElementById(
        "micButton"
      );


    if (button) {

      button.addEventListener(
        "click",
        startMicrophone
      );

    }

  }
);