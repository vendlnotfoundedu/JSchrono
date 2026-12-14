console.log("shapes.js loaded");

const shapes = document.querySelectorAll("li.items-center");
const colorSelect = document.getElementById("select-color");
const sizeSelect = document.getElementById("select-size");
const shapeSelect = document.getElementById("select-shape");

const filterColor = (color) => `li:not(:has(.text-${color}-500))`;

colorSelect.addEventListener("change", (event) => {
    // Handle color change
    console.log("Color changed to:", event.target.value);
    const filteredColors = document.querySelectorAll(filterColor(event.target.value));

    const listItems = document.getElementById("shape-list");
    filteredColors.forEach((shape) => {
        listItems.removeChild(shape);
    });
});
