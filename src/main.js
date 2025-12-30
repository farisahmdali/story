import './style.css'

// ==================== Rain System ====================
class RainSystem {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.drops = [];
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    this.config = {
      rainCount: 100,
      speedBase: 5,
      wind: 0,
      color: 'rgba(174, 194, 224, 0.5)',
      bgColor: 'rgb(5, 5, 5)',
      bgGradient: null,
      blur: false
    };

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.animate();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.initDrops();
  }

  setConfig(newConfig) {
    this.config = { ...this.config, ...newConfig };
    if (this.drops.length < this.config.rainCount) {
      while (this.drops.length < this.config.rainCount) {
        this.drops.push(this.createDrop());
      }
    } else if (this.drops.length > this.config.rainCount) {
      this.drops.splice(this.config.rainCount);
    }
  }

  createDrop() {
    return {
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      l: Math.random() * 20 + 10,
      xs: (Math.random() * 2 - 1) * this.config.wind,
      ys: Math.random() * this.config.speedBase + this.config.speedBase
    };
  }

  initDrops() {
    this.drops = [];
    for (let i = 0; i < this.config.rainCount; i++) {
      this.drops.push(this.createDrop());
    }
  }

  animate() {
    // Background
    if (this.config.bgGradient) {
      const grd = this.ctx.createLinearGradient(0, 0, 0, this.height);
      grd.addColorStop(0, this.config.bgGradient[0]);
      grd.addColorStop(1, this.config.bgGradient[1]);
      this.ctx.fillStyle = grd;
    } else {
      this.ctx.fillStyle = this.config.bgColor;
    }

    this.ctx.fillRect(0, 0, this.width, this.height);

    // Drops
    this.ctx.strokeStyle = this.config.color;
    this.ctx.lineWidth = 1.5;
    this.ctx.lineCap = 'round';

    this.ctx.beginPath();
    for (let i = 0; i < this.drops.length; i++) {
      const d = this.drops[i];
      this.ctx.moveTo(d.x, d.y);
      this.ctx.lineTo(d.x + d.xs, d.y + d.l);

      d.x += d.xs;
      d.y += d.ys;

      if (d.x > this.width || d.x < 0 || d.y > this.height) {
        d.x = Math.random() * this.width;
        d.y = -20;
        d.xs = (Math.random() * 2 - 1) * this.config.wind;
        d.ys = Math.random() * this.config.speedBase + this.config.speedBase;
      }
    }
    this.ctx.stroke();

    requestAnimationFrame(() => this.animate());
  }
}

// ==================== Bokeh System ====================
class BokehSystem {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.active = false;

    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.animate();
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width;
    this.canvas.height = this.height;
    this.initParticles();
  }

  activate() {
    this.active = true;
    this.canvas.classList.add('active');
  }

  deactivate() {
    this.active = false;
    this.canvas.classList.remove('active');
  }

  initParticles() {
    this.particles = [];
    for (let i = 0; i < 30; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        radius: Math.random() * 40 + 20,
        color: `rgba(${Math.floor(Math.random() * 100 + 150)}, ${Math.floor(Math.random() * 100 + 150)}, ${Math.floor(Math.random() * 50 + 200)}, ${Math.random() * 0.3 + 0.1})`,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        pulse: Math.random() * Math.PI * 2
      });
    }
  }

  animate() {
    if (!this.active) {
      requestAnimationFrame(() => this.animate());
      return;
    }

    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let p of this.particles) {
      p.pulse += 0.02;
      const pulseSize = Math.sin(p.pulse) * 5;

      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius + pulseSize, 0, Math.PI * 2);
      this.ctx.fillStyle = p.color;
      this.ctx.filter = 'blur(15px)';
      this.ctx.fill();
      this.ctx.filter = 'none';

      p.x += p.vx;
      p.y += p.vy;

      if (p.x < -50) p.x = this.width + 50;
      if (p.x > this.width + 50) p.x = -50;
      if (p.y < -50) p.y = this.height + 50;
      if (p.y > this.height + 50) p.y = -50;
    }

    requestAnimationFrame(() => this.animate());
  }
}

// ==================== Scene Configurations ====================
const SCENE_CONFIGS = {
  'rain-window': {
    rain: {
      rainCount: 800,
      speedBase: 15,
      wind: 0.5,
      bgGradient: ['#1a1f2e', '#0a0a12'],
      color: 'rgba(174, 194, 224, 0.6)'
    },
    bokeh: true,
    spotlight: false,
    fog: false,
    vignette: 'normal'
  },
  'reflection': {
    rain: {
      rainCount: 500,
      speedBase: 10,
      wind: 0,
      bgGradient: ['#2e1a1a', '#1a100a'],
      color: 'rgba(255, 200, 150, 0.4)'
    },
    bokeh: true,
    spotlight: false,
    fog: false,
    vignette: 'normal'
  },
  'naina': {
    rain: {
      rainCount: 100,
      speedBase: 2,
      wind: 0,
      bgGradient: ['#0f0f0f', '#000000'],
      color: 'rgba(150, 150, 180, 0.3)'
    },
    bokeh: false,
    spotlight: false,
    fog: true,
    vignette: 'intense'
  },
  'dialogue': {
    rain: {
      rainCount: 200,
      speedBase: 5,
      wind: 0,
      bgGradient: ['#1a1a1a', '#050505'],
      color: 'rgba(174, 194, 224, 0.4)'
    },
    bokeh: false,
    spotlight: false,
    fog: false,
    vignette: 'normal'
  },
  'tension': {
    rain: {
      rainCount: 1200,
      speedBase: 25,
      wind: 8,
      bgGradient: ['#1a0505', '#0a0000'],
      color: 'rgba(255, 150, 150, 0.5)'
    },
    bokeh: false,
    spotlight: false,
    fog: false,
    vignette: 'intense'
  },
  'paper': {
    rain: {
      rainCount: 30,
      speedBase: 1,
      wind: 0,
      bgGradient: ['#333333', '#111111'],
      color: 'rgba(200, 200, 200, 0.3)'
    },
    bokeh: false,
    spotlight: true,
    fog: false,
    vignette: 'normal'
  },
  'leaving': {
    rain: {
      rainCount: 300,
      speedBase: 8,
      wind: -2,
      bgGradient: ['#0a0a0a', '#000000'],
      color: 'rgba(150, 150, 180, 0.4)'
    },
    bokeh: false,
    spotlight: false,
    fog: true,
    vignette: 'normal'
  },
  'solitude': {
    rain: {
      rainCount: 5,
      speedBase: 3,
      wind: 0,
      bgGradient: ['#000022', '#00001a'],
      color: 'rgba(150, 180, 255, 0.5)'
    },
    bokeh: false,
    spotlight: false,
    fog: false,
    vignette: 'intense'
  }
};

// ==================== Initialize Systems ====================
const rainSystem = new RainSystem('bg-canvas');
const bokehSystem = new BokehSystem('bokeh-canvas');
const spotlight = document.getElementById('spotlight');
const vignette = document.getElementById('vignette');
const fog = document.getElementById('fog');

// ==================== Scene Observer ====================
const observerOptions = {
  root: null,
  rootMargin: '-30% 0px -30% 0px',
  threshold: 0
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
      const sceneId = entry.target.dataset.scene;
      const config = SCENE_CONFIGS[sceneId];

      if (config) {
        // Apply rain config
        if (config.rain) {
          rainSystem.setConfig(config.rain);
        }

        // Bokeh
        if (config.bokeh) {
          bokehSystem.activate();
        } else {
          bokehSystem.deactivate();
        }

        // Spotlight
        if (config.spotlight) {
          spotlight.classList.add('active');
        } else {
          spotlight.classList.remove('active');
        }

        // Fog
        if (config.fog) {
          fog.classList.add('active');
        } else {
          fog.classList.remove('active');
        }

        // Vignette
        if (config.vignette === 'intense') {
          vignette.classList.add('intense');
        } else {
          vignette.classList.remove('intense');
        }
      }
    } else {
      entry.target.classList.remove('active');
    }
  });
}, observerOptions);

document.querySelectorAll('.scene').forEach(scene => {
  observer.observe(scene);
});

