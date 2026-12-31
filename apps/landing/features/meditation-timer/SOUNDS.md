# Timer sounds

All recordings are from Freesound under CC0 1.0: free for commercial use, no credit required.

| File in `public/sounds` | Recording | Author |
|---|---|---|
| `bowl.mp3` | [Tibetan singing bowl 1](https://freesound.org/s/553049/) | itinerantmonk108 |
| `birds.mp3` | [Dawn chorus](https://freesound.org/s/611453/) | Synge101 |
| `stream.mp3` | [Brook, stream, flowing water](https://freesound.org/s/567730/) | TRP |
| `drops.mp3` | [Water dripping (large echo)](https://freesound.org/s/162116/) | editor_adp |
| `waterfall.mp3` | [Waterfall 01, medium](https://freesound.org/s/463265/) | Julien_Matthey |
| `rain.mp3` | [Gentle suburb rain](https://freesound.org/s/397636/) | moriendi16 |
| `ocean.mp3` | [Sea surf, Baltic Sea](https://freesound.org/s/615246/) | Fenodyrie |
| `night.mp3` | [Rural summer night](https://freesound.org/s/425425/) | AnthonyRamirez |

Every file except the bowl is a seamless 60-second loop followed by one more second
that repeats its beginning. `lib/session-audio.ts` loops from 0.5 s to 60.5 s, so a new
file must have the same shape.
