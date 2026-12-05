# DAC Hub credits

## Audio

All sound in the DAC Hub is **synthesised live in the browser with the Web Audio API** (`src/audio.js`).
No audio files are downloaded, bundled or streamed, so there is no third-party audio, no licence to
attribute, and the added asset size is 0 bytes (about 12 kB of JavaScript).

| Sound | How it is made |
|---|---|
| Space background music | Generative ambient: slowly changing pad chords (detuned sine/triangle oscillators, low-pass filter with slow LFO), a deep drone, "solar wind" band-passed noise, and sparse bell notes from an A-minor pentatonic scale through a soft echo and a synthetic reverb. It never repeats exactly. |
| Footsteps | Short filtered-noise burst plus a low thump, one per leg swing while a bot walks. |
| Chit-chat murmur | Voice-like babble (sawtooth with moving formant filters), only when two or more bots are together in the pantry, gaming area or pool area. |
| Coffee machine | Grinder (modulated noise), brew hiss, pouring/gurgle with droplet blips, ceramic clink at the coffee spot. |
| Pool table | Ball clacks, doubles, break scatter, and the occasional pocket drop at the pool table. |
| Video game | 8-bit square-wave blips, arpeggios, coin and laser sounds at the arcade cabinet and the TV. |

Sound effects are positional (Web Audio `PannerNode`): they are louder near the point the camera is
looking at. They depend only on where the ambient wandering bots are and which spot they use; they never read
any status, task or activity data. Sound is off until the visitor taps the speaker button; the choice
(and volume) is remembered in `localStorage`.

Everything else: three.js (MIT licence).
