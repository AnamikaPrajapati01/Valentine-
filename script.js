/**
 * THE MAGIC BEHIND THE SCENE
 * Crafting a premium experience with canvas particles and smooth state management.
 */

class ValentineApp {
    constructor() {
        this.canvas = document.getElementById('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.particles = [];
        this.envelope = document.getElementById('envelope');
        this.seal = document.getElementById('seal');
        this.celebration = document.getElementById('celebration');
        this.msg = "My Dearest,\n\nI was trying to find the right words to tell you how much you mean to me, but words always seem to fall short. You're the person who makes the ordinary feel extraordinary. Every laugh we share, every quiet moment, and every dream we talk about is a treasure to me.\n\nYou are my home, my peace, and my favorite adventure. Thank you for being exactly who you are.\n\nHappy Valentine's Day, my love. Forever yours.";

        this.init();
    }

    init() {
        this.resize();
        window.addEventListener('resize', () => this.resize());
        this.bindEvents();
        this.animate();
        this.createFloatingHearts();
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    bindEvents() {
        this.envelope.addEventListener('click', () => this.openLetter());

        document.getElementById('yesBtn').addEventListener('click', () => {
            this.celebration.classList.add('active');
            this.spawnExplosion();
        });
    }

    openLetter() {
        if (this.envelope.classList.contains('open')) return;

        this.envelope.classList.add('open');
        this.typeWriter();
    }

    async typeWriter() {
        const target = document.getElementById('typewriter');
        target.innerHTML = '';
        const lines = this.msg.split('\n');

        for (let line of lines) {
            const p = document.createElement('p');
            p.style.marginBottom = '1.5rem';
            target.appendChild(p);

            for (let char of line) {
                p.innerHTML += char;
                await new Promise(r => setTimeout(r, 45));
            }
        }
    }

    createFloatingHearts() {
        setInterval(() => {
            if (this.particles.length < 40) {
                this.particles.push(new HeartParticle(this.canvas.width, this.canvas.height));
            }
        }, 300);
    }

    spawnExplosion() {
        for (let i = 0; i < 100; i++) {
            this.particles.push(new CelebrationParticle(this.canvas.width / 2, this.canvas.height / 2));
        }
    }

    animate() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles.forEach((p, i) => {
            p.update();
            p.draw(this.ctx);
            if (p.life <= 0) this.particles.splice(i, 1);
        });

        requestAnimationFrame(() => this.animate());
    }
}

class HeartParticle {
    constructor(w, h) {
        this.x = Math.random() * w;
        this.y = h + 50;
        this.size = Math.random() * 15 + 10;
        this.speed = Math.random() * 1.5 + 0.5;
        this.opacity = Math.random() * 0.5 + 0.2;
        this.life = 1;
        this.oscillation = Math.random() * 100;
    }

    update() {
        this.y -= this.speed;
        this.x += Math.sin(this.y / 50 + this.oscillation) * 1.2;
        if (this.y < -50) this.life = 0;
    }

    draw(ctx) {
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = '#ff3366';
        ctx.font = `${this.size}px serif`;
        ctx.fillText('❤️', this.x, this.y);
    }
}

class CelebrationParticle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.vx = (Math.random() - 0.5) * 12;
        this.vy = (Math.random() - 0.5) * 12;
        this.size = Math.random() * 4 + 2;
        this.life = 1;
        this.color = `hsl(${Math.random() * 40 + 340}, 100%, 65%)`;
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += 0.15;
        this.life -= 0.012;
    }

    draw(ctx) {
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}

document.addEventListener('DOMContentLoaded', () => {
    new ValentineApp();
});
