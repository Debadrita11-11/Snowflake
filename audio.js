// ==========================================
// AUDIO SNOWFLAKE
// AUDIO SYSTEM
// ==========================================

let mic;
let fft;
let amplitude;

let microphoneStarted = false;


// Final smoothed values used by sketch.js

let volumeLevel = 0;
let bassLevel = 0;
let midLevel = 0;
let trebleLevel = 0;


// ==========================================
// START MICROPHONE
// ==========================================

async function startMicrophone() {

  const micButton =
    document.getElementById("micButton");

  const statusText =
    document.getElementById("statusText");


  try {

    // Required by browsers before audio starts

    await userStartAudio();


    mic = new p5.AudioIn();


    mic.start(

      function () {

        // --------------------------
        // AMPLITUDE
        // --------------------------

        amplitude =
          new p5.Amplitude();

        amplitude.setInput(mic);

        amplitude.smooth(0.15);


        // --------------------------
        // FFT
        // --------------------------

        fft =
          new p5.FFT(
            0.82,
            1024
          );

        fft.setInput(mic);


        microphoneStarted = true;


        micButton.innerText =
          "MICROPHONE ACTIVE";

        micButton.classList.add(
          "active"
        );


        statusText.innerText =
          "LISTENING TO YOUR SOUND";


        console.log(
          "Audio Snowflake microphone started."
        );

      },


      function (error) {

        console.error(
          "Microphone error:",
          error
        );


        micButton.innerText =
          "TRY MICROPHONE AGAIN";


        statusText.innerText =
          "MICROPHONE PERMISSION REQUIRED";

      }

    );

  }

  catch (error) {

    console.error(
      error
    );


    micButton.innerText =
      "TRY MICROPHONE AGAIN";


    statusText.innerText =
      "PLEASE ALLOW MICROPHONE ACCESS";

  }

}


// ==========================================
// AUDIO ANALYSIS
// ==========================================

function analyzeAudio() {

  if (
    !microphoneStarted ||
    !mic ||
    !fft ||
    !amplitude
  ) {

    returnToRest();

    return;
  }


  // ========================================
  // RAW MICROPHONE LEVEL
  // ========================================

  let rawVolume =
    amplitude.getLevel();


  /*
     Sensitivity.

     Increase this if you want even softer
     sounds to trigger the snowflake.
  */

  const sensitivity = 18;


  let boosted =
    rawVolume * sensitivity;


  // Ignore only extremely tiny electrical noise

  const noiseFloor =
    0.0004;


  if (
    boosted < noiseFloor
  ) {

    boosted = 0;

  }


  // ========================================
  // NORMALIZED VOLUME
  // ========================================

  let targetVolume =
    map(
      boosted,
      noiseFloor,
      0.08,
      0,
      1,
      true
    );


  /*
     Makes quiet sounds much more visible.
  */

  targetVolume =
    pow(
      targetVolume,
      0.38
    );


  // ========================================
  // FFT
  // ========================================

  fft.analyze();


  let bassEnergy =
    fft.getEnergy(
      40,
      250
    );


  let midEnergy =
    fft.getEnergy(
      250,
      2500
    );


  let trebleEnergy =
    fft.getEnergy(
      2500,
      10000
    );


  let targetBass =
    normalizeFrequency(
      bassEnergy,
      targetVolume
    );


  let targetMid =
    normalizeFrequency(
      midEnergy,
      targetVolume
    );


  let targetTreble =
    normalizeFrequency(
      trebleEnergy,
      targetVolume
    );


  // ========================================
  // SMOOTH MOTION
  // ========================================

  volumeLevel =
    smoothValue(
      volumeLevel,
      targetVolume
    );


  bassLevel =
    smoothValue(
      bassLevel,
      targetBass
    );


  midLevel =
    smoothValue(
      midLevel,
      targetMid
    );


  trebleLevel =
    smoothValue(
      trebleLevel,
      targetTreble
    );

}


// ==========================================
// FREQUENCY NORMALIZATION
// ==========================================

function normalizeFrequency(
  energy,
  volume
) {

  let value =
    map(
      energy,
      3,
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


  /*
     Prevent background frequency noise from
     moving the snowflake when the room is quiet.
  */

  value *=
    pow(
      volume,
      0.55
    );


  value =
    pow(
      value,
      0.55
    );


  return value;
}


// ==========================================
// SMOOTH ATTACK / RELEASE
// ==========================================

function smoothValue(
  current,
  target
) {

  /*
     Fast expansion when sound arrives.
  */

  if (
    target > current
  ) {

    return lerp(
      current,
      target,
      0.24
    );

  }


  /*
     Graceful return after sound disappears.
  */

  return lerp(
    current,
    target,
    0.055
  );
}


// ==========================================
// SILENCE
// ==========================================

function returnToRest() {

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
// BUTTON
// ==========================================

document.addEventListener(
  "DOMContentLoaded",
  function () {

    const micButton =
      document.getElementById(
        "micButton"
      );


    if (micButton) {

      micButton.addEventListener(
        "click",
        startMicrophone
      );

    }

  }
);