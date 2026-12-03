import { mountFluidTitle } from "./fluid-title.js";

// Contact background ripples. The headline is a directional WebGL liquid slice.
export function mountContactLiquid() {
    const PIXI = window.PIXI;
    const host = document.getElementById("contact-liquid");
    const contact = document.getElementById("contact");
    const cubes = document.getElementById("contact-cubes");
    const title = document.getElementById("contact-title");
    if (!host || !contact) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const pointer = { x: 0, y: 0, inside: false, movedAt: 0 };
    mountFluidTitle(title, {
        readPointer: () => {
            const rect = contact.getBoundingClientRect();
            return {
                clientX: rect.left + pointer.x,
                clientY: rect.top + pointer.y,
                inside: pointer.inside,
                moving: performance.now() - pointer.movedAt < 140,
            };
        },
    });
    contact.addEventListener("pointermove", (event) => {
        const rect = host.getBoundingClientRect();
        pointer.inside = true;
        pointer.movedAt = performance.now();
        pointer.x = event.clientX - rect.left;
        pointer.y = event.clientY - rect.top;
    });
    contact.addEventListener("pointerleave", () => {
        pointer.inside = false;
    });

    if (!PIXI) return;

    let app;
    try {
        app = new PIXI.Application({
            resizeTo: host,
            backgroundAlpha: 0,
            antialias: true,
            autoDensity: true,
            resolution: Math.min(window.devicePixelRatio || 1, 2),
        });
    } catch (error) {
        return;
    }

    host.appendChild(app.view);

    const noiseTexture = PIXI.Texture.from(liquidNoise(256));
    noiseTexture.baseTexture.wrapMode = PIXI.WRAP_MODES.REPEAT;
    const displacement = new PIXI.Sprite(noiseTexture);
    displacement.width = 720;
    displacement.height = 720;
    const filter = new PIXI.DisplacementFilter(displacement);
    filter.scale.set(32, 32);

    const fieldTexture = PIXI.Texture.from(liquidField(960, 640));
    const field = new PIXI.Sprite(fieldTexture);
    field.filters = [filter];

    app.stage.addChild(displacement);
    app.stage.addChild(field);
    if (cubes) cubes.style.display = "none";

    let drift = 0;
    let flowX = 0;
    let flowY = 0;

    function fit() {
        const width = host.clientWidth || app.screen.width || 1;
        const height = host.clientHeight || app.screen.height || 1;
        const cover = Math.max(width / fieldTexture.width, height / fieldTexture.height) * 1.45;
        field.scale.set(cover);
        field.position.set((width - fieldTexture.width * cover) / 2, (height - fieldTexture.height * cover) / 2);
        displacement.width = Math.max(width, height) * 1.4;
        displacement.height = displacement.width;
    }

    app.ticker.add(() => {
        drift += 0.65;
        const width = host.clientWidth || 1;
        const height = host.clientHeight || 1;
        const aimX = pointer.inside ? pointer.x - width * 0.5 : 0;
        const aimY = pointer.inside ? pointer.y - height * 0.5 : 0;
        flowX += (aimX - flowX) * 0.06;
        flowY += (aimY - flowY) * 0.06;
        displacement.position.set(drift + flowX, drift * 0.55 + flowY);
        const scale = pointer.inside ? 68 : 32;
        filter.scale.x += (scale - filter.scale.x) * 0.08;
        filter.scale.y += (scale - filter.scale.y) * 0.08;
    });

    fit();
    if (app.renderer && app.renderer.on) app.renderer.on("resize", fit);
    new ResizeObserver(() => fit()).observe(host);

    let running = true;
    new IntersectionObserver(([entry]) => {
        const visible = entry.isIntersecting && !document.hidden;
        if (visible && !running) {
            app.ticker.start();
            running = true;
        } else if (!visible && running) {
            app.ticker.stop();
            running = false;
        }
    }).observe(contact);
    document.addEventListener("visibilitychange", () => {
        if (document.hidden && running) {
            app.ticker.stop();
            running = false;
        } else if (!document.hidden && !running) {
            app.ticker.start();
            running = true;
        }
    });
}

function liquidNoise(size) {
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "rgb(128,128,128)";
    ctx.fillRect(0, 0, size, size);
    for (let i = 0; i < 28; i += 1) {
        const x = Math.random() * size;
        const y = Math.random() * size;
        const radius = 28 + Math.random() * 70;
        const red = Math.floor(40 + Math.random() * 200);
        const green = Math.floor(40 + Math.random() * 200);
        const paint = ctx.createRadialGradient(x, y, 0, x, y, radius);
        paint.addColorStop(0, `rgba(${red},${green},128,0.95)`);
        paint.addColorStop(1, "rgba(128,128,128,0)");
        ctx.fillStyle = paint;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
    }
    return canvas;
}

function liquidField(width, height) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, width, height);
    const washes = [
        [0.2, 0.3, "rgba(255,95,0,0.22)"],
        [0.78, 0.62, "rgba(255,255,255,0.08)"],
        [0.45, 0.8, "rgba(255,95,0,0.12)"],
    ];
    washes.forEach(([px, py, color]) => {
        const x = px * width;
        const y = py * height;
        const paint = ctx.createRadialGradient(x, y, 0, x, y, width * 0.38);
        paint.addColorStop(0, color);
        paint.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = paint;
        ctx.fillRect(0, 0, width, height);
    });
    ctx.strokeStyle = "rgba(255,255,255,0.09)";
    ctx.lineWidth = 1;
    for (let x = 24; x < width; x += 48) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    }
    for (let y = 24; y < height; y += 48) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }
    return canvas;
}
