import { Component, signal } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  templateUrl: './app.html'
})
class Portfolio {
  github = 'https://github.com/Okina021';
  colors = signal(['#FF6135','#FFC868','#FFF1CD','#719F89','#243B36']);
  roll() {
    const hue = Math.random() * 360;
    this.colors.set([0,1,2,3,4].map(i => {
      const angle = (hue + i*32) / 180 * Math.PI;
      return '#' + [0,4,2].map(offset =>
        Math.round(151 + 94*Math.cos(angle + offset*Math.PI/3))
          .toString(16).padStart(2,'0')).join('').toUpperCase();
    }));
  }

  elapsed = signal(0);
  running = signal(false);
  private timer?: number;
  toggle() {
    if (this.running()) {
      window.clearInterval(this.timer);
    } else {
      const start = Date.now() - this.elapsed();
      this.timer = window.setInterval(() => this.elapsed.set(Date.now()-start), 40);
    }
    this.running.update(v => !v);
  }
  reset() {
    if (this.running()) this.toggle();
    this.elapsed.set(0);
  }
  time() {
    const t = this.elapsed();
    return [t/60000, t/1000%60, t/10%100]
      .map(n => Math.floor(n).toString().padStart(2,'0')).join(':');
  }
}

bootstrapApplication(Portfolio).catch(console.error);

