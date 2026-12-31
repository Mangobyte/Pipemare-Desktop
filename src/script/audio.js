/* 

 sound effect and music handling

*/


const sfx = {
    pipe:{
        move:[
            new Audio('src/sound/door_hatch_squeak_open_01.wav'),
            new Audio('src/sound/door_hatch_squeak_open_02.wav'),
            new Audio('src/sound/door_hatch_squeak_open_03.wav'),
            new Audio('src/sound/door_hatch_squeak_open_01.wav'),
            new Audio('src/sound/door_hatch_squeak_open_02.wav'),
            new Audio('src/sound/door_hatch_squeak_open_03.wav')
        ]
    }
}

function play_random_sound(sfx_list){
    const a = sfx_list[Math.floor(Math.random()*sfx_list.length)];
    a.preservesPitch = false;
    a.volume = 0.10 + Math.random()*0.05;
    a.playbackRate = 0.85 + Math.random()*0.3;
    a.play();
}

const audioCtx = new AudioContext();
const gainNode = audioCtx.createGain();
gainNode.connect(audioCtx.destination);

let source;

async function playSeamlessLoop(url) {
  const response = await fetch(url);
  const arrayBuffer = await response.arrayBuffer();
  const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer);
  const now = audioCtx.currentTime;
    const fadeDuration = 25;
    gainNode.gain.setValueAtTime(0.001, now);
    gainNode.gain.exponentialRampToValueAtTime(0.15, now + fadeDuration);
    //gainNode.gain.linearRampToValueAtTime(0.2, now + fadeDuration);

  source = audioCtx.createBufferSource();
  source.buffer = audioBuffer;
  source.loop = true;

  source.connect(gainNode);
  source.start(0);
}
