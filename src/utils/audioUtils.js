export const createSoothingMusic = (musicVolume) => {
  if (typeof window === 'undefined' || !window.AudioContext) return null;

  const AudioContext = window.AudioContext || window.webkitAudioContext;
  const audioContext = new AudioContext();

  const masterGain = audioContext.createGain();
  masterGain.gain.value = musicVolume;
  masterGain.connect(audioContext.destination);

  // Deep bass pad (root note)
  const bass = audioContext.createOscillator();
  bass.type = 'sine';
  bass.frequency.value = 65.41; // C2
  const bassGain = audioContext.createGain();
  bassGain.gain.value = 0.15;
  bass.connect(bassGain);
  bassGain.connect(masterGain);

  // Warm pad layer
  const pad1 = audioContext.createOscillator();
  pad1.type = 'triangle';
  pad1.frequency.value = 130.81; // C3
  const pad1Gain = audioContext.createGain();
  pad1Gain.gain.value = 0.08;
  pad1.connect(pad1Gain);
  
  const pad1Filter = audioContext.createBiquadFilter();
  pad1Filter.type = 'lowpass';
  pad1Filter.frequency.value = 600;
  pad1Filter.Q.value = 1;
  pad1Gain.connect(pad1Filter);
  pad1Filter.connect(masterGain);

  // High ethereal pad
  const pad2 = audioContext.createOscillator();
  pad2.type = 'sine';
  pad2.frequency.value = 392; // G4
  const pad2Gain = audioContext.createGain();
  pad2Gain.gain.value = 0.05;
  pad2.connect(pad2Gain);
  
  const pad2Filter = audioContext.createBiquadFilter();
  pad2Filter.type = 'lowpass';
  pad2Filter.frequency.value = 1200;
  pad2Gain.connect(pad2Filter);
  pad2Filter.connect(masterGain);

  // Gentle melody with pentatonic scale
  const melody = audioContext.createOscillator();
  melody.type = 'sine';
  const melodyGain = audioContext.createGain();
  melodyGain.gain.value = 0.06;
  melody.connect(melodyGain);
  
  const melodyFilter = audioContext.createBiquadFilter();
  melodyFilter.type = 'lowpass';
  melodyFilter.frequency.value = 2000;
  melodyGain.connect(melodyFilter);
  melodyFilter.connect(masterGain);

  // Soothing pentatonic melody (C pentatonic: C D E G A)
  const notes = [261.63, 293.66, 329.63, 392, 440, 523.25]; // C4 to C5 pentatonic
  let noteIndex = 0;
  const melodyInterval = setInterval(() => {
    // Slow, meditative note changes
    melody.frequency.setValueAtTime(notes[noteIndex], audioContext.currentTime);
    melody.frequency.exponentialRampToValueAtTime(
      notes[noteIndex] * 1.01, 
      audioContext.currentTime + 2
    );
    noteIndex = (noteIndex + 1) % notes.length;
  }, 4000); // Change note every 4 seconds

  // Gentle LFO for pad modulation
  const lfo = audioContext.createOscillator();
  lfo.frequency.value = 0.2; // Very slow modulation
  const lfoGain = audioContext.createGain();
  lfoGain.gain.value = 50;
  lfo.connect(lfoGain);
  lfoGain.connect(pad1Filter.frequency);
  lfoGain.connect(pad2Filter.frequency);

  // Start all oscillators
  bass.start();
  pad1.start();
  pad2.start();
  melody.start();
  lfo.start();

  return { 
    bass, pad1, pad2, melody, lfo, 
    melodyInterval, masterGain, audioContext 
  };
};
