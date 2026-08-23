let mic;
let amplitude;
let fft;

let microphoneStarted = false;

let volumeLevel = 0;
let bassLevel = 0;
let midLevel = 0;
let trebleLevel = 0;


// =======================================
// START MICROPHONE
// =======================================

async function startMicrophone() {

  try {

    await userStartAudio();

    mic = new p5.AudioIn();

    mic.start(
      () => {

        amplitude = new p5.Amplitude();

        amplitude.setInput(mic);

        amplitude.smooth(0.1);


        fft = new p5.FFT(
          0.85,
          1024
        );

        fft.setInput(mic);


        microphoneStarted = true;


        const button =
          document.getElementById(
            "micButton"
          );


        if (button) {

          button.innerText =
            "MICROPHONE ACTIVE";

          button.disabled = true;
        }


        console.log(
          "Microphone started."
        );

      },

      (error) => {

        console.error(
          "Microphone error:",
          error
        );
      }
    );

  } catch (error) {

    console.error(
      "Could not start microphone:",
      error
    );
  }
}


// =======================================
// ANALYZE AUDIO
// =======================================

function analyzeAudio() {

  if (
    !microphoneStarted ||
    !amplitude ||
    !fft
  ) {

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

    return;
  }


  // ============================
  // OVERALL VOLUME
  // ============================

  let rawVolume =
    amplitude.getLevel();


  // Increase for more sensitivity
  let boostedVolume =
    rawVolume * 12;


  let targetVolume =
    map(
      boostedVolume,
      0.0007,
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


  // ============================
  // FFT
  // ============================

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
    map(
      bass,
      4,
      185,
      0,
      1,
      true
    );


  let targetMid =
    map(
      mids,
      4,
      175,
      0,
      1,
      true
    );


  let targetTreble =
    map(
      treble,
      4,
      165,
      0,
      1,
      true
    );


  targetBass *=
    targetVolume;


  targetMid *=
    targetVolume;


  targetTreble *=
    targetVolume;


  // ============================
  // SMOOTH REACTION
  // ============================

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


// =======================================
// SMOOTHING
// =======================================

function smoothAudio(
  current,
  target
) {

  // Faster growth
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


  // Slower return
  return lerp(
    current,
    target,
    0.065
  );
}


// =======================================
// BUTTON
// =======================================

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