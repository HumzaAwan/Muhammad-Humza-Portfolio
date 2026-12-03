// Moves the existing hero grid, meshes, and nodes toward the pointer.
// Opacities and strokes stay in the CSS and the SVG.
export function mountHeroWarp() {
    const field = document.getElementById("hero-field");
    const hero = document.getElementById("hero");
    if (!field || !hero) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const svgs = [...field.querySelectorAll("svg")].map((svg) => ({
        svg,
        paths: [...svg.querySelectorAll("path")].map(bindPath),
        circles: [...svg.querySelectorAll("circle")].map(bindCircle),
    }));
    const nodes = [...field.querySelectorAll(".hero-node")].map(bindNode);

    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    field.prepend(canvas);
    hero.classList.remove("grid-bg");

    const pointer = { x: 0, y: 0, inside: false };
    const step = 50;
    const gridReach = 200;

    function layout() {
        const width = field.clientWidth || 1;
        const height = field.clientHeight || 1;
        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * ratio);
        canvas.height = Math.round(height * ratio);
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function shift(x, y, hx, hy, reach, pull) {
        const dx = x - hx;
        const dy = y - hy;
        const influence = Math.exp(-(dx * dx + dy * dy) / (reach * reach));
        return [x + (hx - x) * influence * pull, y + (hy - y) * influence * pull];
    }

    function bend(x, y, hit) {
        if (!hit) return { x, y, inf: 0 };
        const dx = x - hit.x;
        const dy = y - hit.y;
        const inf = Math.exp(-(dx * dx + dy * dy) / (gridReach * gridReach));
        return {
            x: x + (hit.x - x) * inf * 0.42,
            y: y + (hit.y - y) * inf * 0.42,
            inf,
        };
    }

    function drawGrid(hit) {
        const width = field.clientWidth || 1;
        const height = field.clientHeight || 1;
        ctx.clearRect(0, 0, width, height);
        ctx.lineWidth = 1;
        const cols = Math.ceil(width / step);
        const rows = Math.ceil(height / step);
        const cell = (col, row) => bend(col * step + 0.5, row * step + 0.5, hit);
        const segment = (a, b) => {
            const inf = Math.max(a.inf, b.inf);
            ctx.strokeStyle = `rgba(0,0,0,${(0.03 + inf * 0.14).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
        };
        for (let col = 0; col <= cols; col += 1) {
            let prev = cell(col, 0);
            for (let row = 1; row <= rows; row += 1) {
                const next = cell(col, row);
                segment(prev, next);
                prev = next;
            }
        }
        for (let row = 0; row <= rows; row += 1) {
            let prev = cell(0, row);
            for (let col = 1; col <= cols; col += 1) {
                const next = cell(col, row);
                segment(prev, next);
                prev = next;
            }
        }
    }

    function localPoint(svg) {
        if (!pointer.inside) return null;
        const point = svg.createSVGPoint();
        point.x = pointer.clientX;
        point.y = pointer.clientY;
        const matrix = svg.getScreenCTM();
        if (!matrix) return null;
        return point.matrixTransform(matrix.inverse());
    }

    function ease(current, target) {
        current.x += (target.x - current.x) * 0.2;
        current.y += (target.y - current.y) * 0.2;
    }

    function warpSvg(entry) {
        const hit = localPoint(entry.svg);
        const reach = entry.svg.viewBox.baseVal.width * 0.42;
        entry.paths.forEach((path) => {
            path.cur.forEach((point, index) => {
                const base = path.base[index];
                let x = base.x;
                let y = base.y;
                if (hit) [x, y] = shift(base.x, base.y, hit.x, hit.y, reach, 0.62);
                ease(point, { x, y });
            });
            path.el.setAttribute("d", writePath(path.cmds, path.cur));
        });
        entry.circles.forEach((circle) => {
            let x = circle.base.x;
            let y = circle.base.y;
            if (hit) [x, y] = shift(circle.base.x, circle.base.y, hit.x, hit.y, reach, 0.62);
            ease(circle.cur, { x, y });
            circle.el.setAttribute("cx", circle.cur.x.toFixed(2));
            circle.el.setAttribute("cy", circle.cur.y.toFixed(2));
        });
    }

    function warpNodes(hit) {
        nodes.forEach((node) => {
            let x = node.base.x;
            let y = node.base.y;
            if (hit) [x, y] = shift(node.base.x, node.base.y, hit.x, hit.y, 160, 0.5);
            ease(node.cur, { x, y });
            node.el.style.left = `${node.cur.x}px`;
            node.el.style.top = `${node.cur.y}px`;
        });
    }

    let looping = false;
    let onScreen = false;
    function frame() {
        if (!looping) return;
        requestAnimationFrame(frame);
        const rect = field.getBoundingClientRect();
        const hit = pointer.inside ? { x: pointer.clientX - rect.left, y: pointer.clientY - rect.top } : null;
        drawGrid(hit);
        svgs.forEach(warpSvg);
        warpNodes(hit);
    }
    function start() {
        if (looping || !onScreen || document.hidden) return;
        looping = true;
        frame();
    }
    function stop() {
        looping = false;
    }

    layout();
    drawGrid(null);
    window.addEventListener("pointermove", (event) => {
        const rect = hero.getBoundingClientRect();
        pointer.inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
        pointer.clientX = event.clientX;
        pointer.clientY = event.clientY;
    });
    hero.addEventListener("pointerleave", () => {
        pointer.inside = false;
    });
    new ResizeObserver(() => {
        layout();
        if (!looping) drawGrid(null);
    }).observe(field);
    new IntersectionObserver(([entry]) => {
        onScreen = entry.isIntersecting;
        if (onScreen) start();
        else stop();
    }).observe(hero);
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) stop();
        else start();
    });
}

function bindPath(el) {
    const parsed = parsePath(el.getAttribute("d") || "");
    const base = parsed.filter((part) => part.cmd !== "Z").map((part) => ({ x: part.x, y: part.y }));
    return {
        el,
        cmds: parsed.map((part) => part.cmd),
        base,
        cur: base.map((point) => ({ x: point.x, y: point.y })),
    };
}

function bindCircle(el) {
    const base = { x: Number(el.getAttribute("cx")), y: Number(el.getAttribute("cy")) };
    return { el, base, cur: { x: base.x, y: base.y } };
}

function bindNode(el) {
    const base = { x: parseFloat(el.style.left), y: parseFloat(el.style.top) };
    return { el, base, cur: { x: base.x, y: base.y } };
}

function parsePath(d) {
    const tokens = d.match(/[MLZ]|-?\d*\.?\d+/gi) || [];
    const points = [];
    let index = 0;
    let cmd = "M";
    while (index < tokens.length) {
        const token = tokens[index];
        if (/[MLZ]/i.test(token)) {
            cmd = token.toUpperCase();
            index += 1;
            if (cmd === "Z") points.push({ cmd: "Z" });
            continue;
        }
        points.push({ cmd, x: parseFloat(token), y: parseFloat(tokens[index + 1]) });
        index += 2;
        if (cmd === "M") cmd = "L";
    }
    return points;
}

function writePath(cmds, points) {
    let path = "";
    let index = 0;
    cmds.forEach((cmd) => {
        if (cmd === "Z") {
            path += "Z";
            return;
        }
        const point = points[index];
        index += 1;
        path += `${cmd}${point.x.toFixed(1)} ${point.y.toFixed(1)}`;
    });
    return path;
}
