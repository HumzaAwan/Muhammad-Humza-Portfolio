// Directional liquid slice on one headline. The type is drawn to a canvas
// and only the pixels along the cursor's path are pulled, then they spring back.
export function mountFluidTitle(title, options = {}) {
    if (!title) return;
    const settings = {
        dragStrength: 2.2,
        trailRadius: 68,
        damping: 0.945,
        glow: [0.45, 1.0, 0.92],
        maxOffset: 0.16,
        parts: [
            { text: "GET IN ", color: "#ffffff" },
            { text: "TOUCH", color: "#ff5f00" },
        ],
        ...options,
    };
    const readPointer = settings.readPointer;
    if (!readPointer) return;

    const canvas = document.createElement("canvas");
    canvas.className = "fluid-title";
    canvas.setAttribute("aria-hidden", "true");
    const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: false, antialias: true });
    if (!gl) return;

    const program = createProgram(gl, VERT, FRAG);
    if (!program) {
        canvas.remove();
        return;
    }

    title.classList.add("is-fluid");
    title.appendChild(canvas);
    const accent = title.querySelector(".fill-accent");
    if (accent) accent.style.setProperty("color", "transparent", "important");

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    gl.useProgram(program);
    gl.uniform1i(gl.getUniformLocation(program, "uText"), 0);
    gl.uniform1i(gl.getUniformLocation(program, "uFlow"), 1);
    const maxOffLoc = gl.getUniformLocation(program, "uMaxOff");
    const glowLoc = gl.getUniformLocation(program, "uGlow");
    gl.uniform1f(maxOffLoc, settings.maxOffset);
    gl.uniform3fv(glowLoc, settings.glow);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    const textTexture = gl.createTexture();
    const flowTexture = gl.createTexture();
    const textCanvas = document.createElement("canvas");
    const textCtx = textCanvas.getContext("2d");
    let flow = new Float32Array(0);
    let flowW = 2;
    let flowH = 2;
    let cssW = 2;
    let cssH = 2;
    const padX = 56;
    const padY = 64;
    let lastX = null;
    let lastY = null;

    function resize() {
        const rect = title.getBoundingClientRect();
        cssW = Math.max(2, rect.width);
        cssH = Math.max(2, rect.height);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const pixelW = Math.round((cssW + padX * 2) * dpr);
        const pixelH = Math.round((cssH + padY * 2) * dpr);
        canvas.style.left = `${-padX}px`;
        canvas.style.top = `${-padY}px`;
        canvas.style.width = `${cssW + padX * 2}px`;
        canvas.style.height = `${cssH + padY * 2}px`;
        canvas.width = pixelW;
        canvas.height = pixelH;
        gl.viewport(0, 0, pixelW, pixelH);
        textCanvas.width = pixelW;
        textCanvas.height = pixelH;
        flowW = Math.max(2, pixelW >> 1);
        flowH = Math.max(2, pixelH >> 1);
        flow = new Float32Array(flowW * flowH * 2);
        drawType();
        uploadText();
        uploadFlow();
    }

    function drawType() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const style = getComputedStyle(title);
        textCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
        textCtx.clearRect(0, 0, cssW + padX * 2, cssH + padY * 2);
        textCtx.font = style.font;
        textCtx.textBaseline = "middle";
        textCtx.textAlign = "left";
        const spacing = parseFloat(style.letterSpacing);
        if (Number.isFinite(spacing)) textCtx.letterSpacing = `${spacing}px`;
        const line = settings.parts.map((part) => part.text).join("");
        const widths = settings.parts.map((part) => textCtx.measureText(part.text).width);
        const total = widths.reduce((sum, width) => sum + width, 0);
        let x = padX + (cssW - total) / 2;
        const y = padY + cssH / 2 + parseFloat(style.fontSize) * 0.04;
        settings.parts.forEach((part, index) => {
            textCtx.fillStyle = part.color;
            textCtx.fillText(part.text, x, y);
            x += widths[index];
        });
        if (!line) return;
    }

    function uploadText() {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textTexture);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, textCanvas);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }

    function uploadFlow() {
        const bytes = new Uint8Array(flowW * flowH * 4);
        const maxOff = settings.maxOffset;
        for (let i = 0; i < flowW * flowH; i += 1) {
            const ox = flow[i * 2];
            const oy = flow[i * 2 + 1];
            bytes[i * 4] = clampByte((0.5 + ox / (2 * maxOff)) * 255);
            bytes[i * 4 + 1] = clampByte((0.5 + oy / (2 * maxOff)) * 255);
            bytes[i * 4 + 2] = 128;
            bytes[i * 4 + 3] = 255;
        }
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, flowTexture);
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, flowW, flowH, 0, gl.RGBA, gl.UNSIGNED_BYTE, bytes);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }

    function stamp(px, py, ox, oy) {
        const radius = settings.trailRadius * (flowW / (cssW + padX * 2));
        const cx = ((px + padX) / (cssW + padX * 2)) * flowW;
        const cy = ((py + padY) / (cssH + padY * 2)) * flowH;
        const x0 = Math.max(0, Math.floor(cx - radius));
        const x1 = Math.min(flowW - 1, Math.ceil(cx + radius));
        const y0 = Math.max(0, Math.floor(cy - radius));
        const y1 = Math.min(flowH - 1, Math.ceil(cy + radius));
        for (let y = y0; y <= y1; y += 1) {
            for (let x = x0; x <= x1; x += 1) {
                const dx = x - cx;
                const dy = y - cy;
                const t = Math.hypot(dx, dy) / radius;
                if (t >= 1) continue;
                const falloff = 1 - smoothstep(0, 1, t);
                const index = (y * flowW + x) * 2;
                flow[index] += (ox - flow[index]) * falloff;
                flow[index + 1] += (oy - flow[index + 1]) * falloff;
            }
        }
    }

    let lastTime = performance.now();
    let looping = false;
    let energy = 0;

    function frame(now) {
        const dt = Math.min(48, now - lastTime);
        lastTime = now;
        const decay = Math.pow(settings.damping, dt / 16.67);
        energy = 0;
        for (let i = 0; i < flow.length; i += 1) {
            flow[i] *= decay;
            energy = Math.max(energy, Math.abs(flow[i]));
        }

        const pointer = readPointer();
        const rect = title.getBoundingClientRect();
        const localX = pointer.clientX - rect.left;
        const localY = pointer.clientY - rect.top;
        const over = localX > -settings.trailRadius && localY > -settings.trailRadius && localX < rect.width + settings.trailRadius && localY < rect.height + settings.trailRadius;
        if (pointer.inside && pointer.moving && over && lastX != null) {
            const dx = localX - lastX;
            const dy = localY - lastY;
            const ox = (dx / (cssW + padX * 2)) * settings.dragStrength;
            const oy = (dy / (cssH + padY * 2)) * settings.dragStrength;
            const dist = Math.hypot(dx, dy);
            const steps = Math.max(1, Math.ceil(dist / (settings.trailRadius * 0.35)));
            for (let step = 1; step <= steps; step += 1) {
                const t = step / steps;
                stamp(lastX + dx * t, lastY + dy * t, ox, oy);
            }
            energy = 1;
        }
        if (pointer.inside) {
            lastX = localX;
            lastY = localY;
        } else {
            lastX = null;
            lastY = null;
        }

        uploadFlow();
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        if (energy > 0.0008 || (pointer.inside && pointer.moving && over)) requestAnimationFrame(frame);
        else looping = false;
    }

    function poke() {
        if (looping) return;
        looping = true;
        lastTime = performance.now();
        requestAnimationFrame(frame);
    }

    resize();
    document.fonts?.ready?.then(() => {
        drawType();
        uploadText();
        if (looping) return;
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    });
    new ResizeObserver(() => {
        resize();
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }).observe(title);
    title.closest("#contact")?.addEventListener("pointermove", poke);
    title.closest("#contact")?.addEventListener("pointerleave", poke);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
}

function smoothstep(edge0, edge1, value) {
    const t = Math.max(0, Math.min(1, (value - edge0) / (edge1 - edge0)));
    return t * t * (3 - 2 * t);
}

function clampByte(value) {
    return Math.max(0, Math.min(255, value));
}

function createProgram(gl, vertexSource, fragmentSource) {
    const vertex = compile(gl, gl.VERTEX_SHADER, vertexSource);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
    if (!vertex || !fragment) return null;
    const program = gl.createProgram();
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
    return program;
}

function compile(gl, type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return null;
    return shader;
}

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAG = `
precision mediump float;
uniform sampler2D uText;
uniform sampler2D uFlow;
uniform float uMaxOff;
uniform vec3 uGlow;
varying vec2 vUv;

void main() {
    vec2 st = vec2(vUv.x, 1.0 - vUv.y);
    vec2 vel = (texture2D(uFlow, st).rg - 0.5) * 2.0 * uMaxOff;
    float disp = length(vel);
    float fall = smoothstep(0.0, 0.012, disp);
    vel *= fall;
    disp *= fall;
    vec2 dir = vel / max(disp, 0.0008);
    vec2 uv = st - vel;
    float shift = disp * 0.28;
    vec4 right = texture2D(uText, uv + dir * shift);
    vec4 mid = texture2D(uText, uv);
    vec4 left = texture2D(uText, uv - dir * shift);
    float ahead = texture2D(uText, uv + dir * 0.01).a;
    float seam = smoothstep(0.05, 0.7, mid.a) * smoothstep(0.02, 0.55, abs(mid.a - ahead));
    seam *= smoothstep(0.002, 0.02, disp);
    vec3 rgb = vec3(right.r, mid.g, left.b) + uGlow * seam;
    gl_FragColor = vec4(rgb, mid.a);
}
`;
