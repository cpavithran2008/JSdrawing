
const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");

const shapeSelect = document.getElementById("shape");

let startX, startY;
let isDrawing = false;

// Mouse down event
canvas.addEventListener("mousedown", function(e) {
    const rect = canvas.getBoundingClientRect();

    startX = (e.clientX - rect.left) * canvas.width / rect.width;
    startY = (e.clientY - rect.top) * canvas.height / rect.height;

    isDrawing = true;
});

// Mouse up event
canvas.addEventListener("mouseup", function(e) {
    if (!isDrawing) return;

    const rect = canvas.getBoundingClientRect();

    let endX = (e.clientX - rect.left) * canvas.width / rect.width;
    let endY = (e.clientY - rect.top) * canvas.height / rect.height;

    const shape = shapeSelect.value;

    ctx.beginPath();

    if (shape === "line") {
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
    }

    else if (shape === "rectangle") {
        ctx.strokeRect(
            startX,
            startY,
            endX - startX,
            endY - startY
        );
    }

    else if (shape === "circle") {
        const radius = Math.sqrt(
            Math.pow(endX - startX, 2) +
            Math.pow(endY - startY, 2)
        );

        ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
        ctx.stroke();
    }

    isDrawing = false;
});

// Stop drawing if mouse leaves canvas
canvas.addEventListener("mouseleave", function() {
    isDrawing = false;
});

// Clear canvas
function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}
