console.log("shapes.js loaded");

const shapes = document.querySelectorAll("li.items-center");
const colorSelect = document.getElementById("select-color");
const sizeSelect = document.getElementById("select-size");
const shapeSelect = document.getElementById("select-shape");

colorSelect.addEventListener("change", (event) => {
    // Handle color change
    console.log("Color changed to:", event.target.value);
    const redShapes = document.querySelectorAll("li:has(.text-red-500)");
    console.log("Red shapes:", redShapes);
    const listItems = document.getElementById("shape-list");
    redShapes.forEach((shape) => {
        listItems.removeChild(shape);
    });
});
