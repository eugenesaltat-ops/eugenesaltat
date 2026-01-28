const cards = document.querySelectorAll(".card");
const dragArea = document.getElementById("dragArea");

let draggedCard = null;

cards.forEach(card => {
    card.addEventListener("dragstart", () => {
        draggedCard = card;
        card.classList.add("dragging");
    });

    card.addEventListener("dragend", () => {
        draggedCard = null;
        card.classList.remove("dragging");
    });
});

if (dragArea) {
    dragArea.addEventListener("dragover", e => {
        e.preventDefault();
        const afterElement = getDragAfterElement(dragArea, e.clientY);
        if (afterElement == null) {
            dragArea.appendChild(draggedCard);
        } else {
            dragArea.insertBefore(draggedCard, afterElement);
        }
    });
}

function getDragAfterElement(container, y) {
    const elements = [...container.querySelectorAll(".card:not(.dragging)")];

    return elements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        }
        return closest;
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}
