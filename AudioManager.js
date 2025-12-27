import { Howl } from 'howler';

/**
 * Pengelola Audio Game
 */
export class AudioManager {
  constructor() {
    this.sounds = {
      spin: new Howl({ src: ['/assets/spin.mp3'] }),
      win: new Howl({ src: ['/assets/win.mp3'] }),
      click: new Howl({ src: ['/assets/click.mp3'] }),
      bgm: new Howl({ 
        src: ['/assets/music.mp3'], 
        loop: true, 
        volume: 0.5 
      })
    };
    this.muted = false;
  }

  play(soundName) {
    if (this.muted) return;
    if (this.sounds[soundName]) {
      this.sounds[soundName].play();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    Howler.mute(this.muted);
    return this.muted;
  }

  startMusic() {
    if (!this.sounds.bgm.playing()) this.sounds.bgm.play();
  }
}