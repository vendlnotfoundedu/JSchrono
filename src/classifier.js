// ===== Settings =====
const CANVAS = 200; // drawing canvas size in pixels
const SIZE = 50; // the network sees a SIZE x SIZE grayscale image

// ===== Page elements =====
const canvas = document.getElementById("canvas");
// willReadFrequently: we read the pixels back often, this makes getImageData faster
const ctx = canvas.getContext("2d", { willReadFrequently: true });
const labelInput = document.getElementById("label"); // the label to store the drawing under
const storeButton = document.getElementById("store-button");
const clearButton = document.getElementById("clear-button");
const trainButton = document.getElementById("train-button");
const classifyButton = document.getElementById("classify-button");
const messageEl = document.getElementById("message"); // status text below the buttons
const countsEl = document.getElementById("counts"); // badges with sample counts per label

// ===== State =====
let drawing = false; // true while the pointer is held down on the canvas
/** @type {import("brain.js").NeuralNetwork<number[], Record<string, number>> | null} */
let net = null; // the brain.js neural network (created when training)
/** @type {{ input: number[], output: Record<string, number> }[]} */
let samples = []; // training data: [{ input: [...numbers], output: { label: 1 } }, ...]

// Turn the drawing into SIZE*SIZE numbers (0 = background, 1 = ink).
// The digit is cropped to its bounding box and centered, so size/position don't matter.
function canvasToInput() {
    const { width: w, height: h } = canvas;
    // RGBA bytes of every pixel: [r, g, b, a, r, g, b, a, ...]
    const data = canvas.getContext("2d").getImageData(0, 0, w, h).data;

    // 1. Find the bounding box of the ink (the dark pixels)
    let minX = w,
        minY = h,
        maxX = -1,
        maxY = -1;
    for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
            // the red channel is enough, the image is black and white
            if (data[(y * w + x) * 4] < 128) {
                minX = Math.min(minX, x);
                maxX = Math.max(maxX, x);
                minY = Math.min(minY, y);
                maxY = Math.max(maxY, y);
            }
        }
    }
    if (maxX < 0) return null; // nothing drawn

    // 2. Scale the box so its longer side fits into SIZE (with a 1px margin),
    //    keeping the aspect ratio
    const bw = maxX - minX + 1; // box width
    const bh = maxY - minY + 1; // box height
    const scale = (SIZE - 2) / Math.max(bw, bh);
    const dw = bw * scale; // scaled width
    const dh = bh * scale; // scaled height

    // 3. Draw the cropped box centered onto a small white SIZE x SIZE canvas
    const small = document.createElement("canvas");
    small.width = SIZE;
    small.height = SIZE;
    const sctx = small.getContext("2d");
    sctx.fillStyle = "white";
    sctx.fillRect(0, 0, SIZE, SIZE);
    sctx.drawImage(canvas, minX, minY, bw, bh, (SIZE - dw) / 2, (SIZE - dh) / 2, dw, dh);
    const px = sctx.getImageData(0, 0, SIZE, SIZE).data;

    // 4. Convert each pixel to a number: white (255) -> 0, black (0) -> 1
    const input = [];
    for (let i = 0; i < px.length; i += 4) input.push(1 - px[i] / 255);
    return input;
}

// Show a status message to the user
function setMessage(text) {
    messageEl.textContent = text;
}

// Paint the whole canvas white
function clear() {
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, CANVAS, CANVAS);
}

// Show the count of stored samples per label as badges
function renderCounts() {
    // count the samples: { "0": 3, "1": 5, ... }
    const counts = {};
    for (const s of samples) {
        const l = Object.keys(s.output)[0]; // the sample's label
        counts[l] = (counts[l] || 0) + 1;
    }
    // rebuild the badges from scratch
    countsEl.innerHTML = "";
    for (const [l, n] of Object.entries(counts)) {
        const badge = document.createElement("span");
        badge.className = "badge bg-secondary me-1";
        badge.textContent = `${l}: ${n}`;
        countsEl.appendChild(badge);
    }
}

// ===== Drawing =====

// Pointer position relative to the canvas' top-left corner
function pos(e) {
    const r = canvas.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
}

// Pointer pressed: set up the pen and start a new stroke
canvas.addEventListener("pointerdown", (e) => {
    drawing = true;
    ctx.lineWidth = 14;
    ctx.lineCap = "round"; // rounded line ends
    ctx.lineJoin = "round"; // rounded corners between segments
    ctx.strokeStyle = "black";
    ctx.fillStyle = "black";
    const [x, y] = pos(e);
    // draw a dot so a single click leaves a mark
    ctx.beginPath();
    ctx.arc(x, y, ctx.lineWidth / 2, 0, Math.PI * 2);
    ctx.fill();
    // start the stroke path for any following movement
    ctx.beginPath();
    ctx.moveTo(x, y);
});

// Pointer moved: extend the line while the pointer is held down
canvas.addEventListener("pointermove", (e) => {
    if (!drawing) return;
    ctx.lineTo(...pos(e));
    ctx.stroke();
});

// Stop drawing when the pointer is released or leaves the canvas
canvas.addEventListener("pointerup", () => (drawing = false));
canvas.addEventListener("pointerleave", () => (drawing = false));

// ===== Actions =====

// Store: save the drawing as a training sample under the chosen label
storeButton.addEventListener("click", () => {
    //store event listener
    const input = canvasToInput();
    const label = labelInput.value;
    // brain.js format: the output is an object with the label as key
    samples.push({ input, output: { [label]: 1 } });
    setMessage(`Stored a "${label}".`);
    renderCounts();
    clear();
});

// Clear: wipe the canvas
clearButton.addEventListener("click", clear);

// Train: build a fresh network and train it on all stored samples
trainButton.addEventListener("click", () => {
    net = new brain.NeuralNetwork({
        hiddenLayers: [64],
    });
    net.train(samples, {
        iterations: 2000,
        errorThresh: 0.005,
    });
    classifyButton.disabled = false;
    setMessage(`Trained on ${samples.length} samples.`);
});

// Classify: ask the trained network what the current drawing is
classifyButton.addEventListener("click", () => {
    const input = canvasToInput();
    const output = brain.likely(input, net);
    const prob = net.run(input)[output];
    setMessage(`I think it's a "${output}" (confidence ${Math.round(prob * 100)}%).`);
});

// start with a white canvas
clear();
