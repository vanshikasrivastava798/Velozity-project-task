// --- GANTT VIEW LOGIC ---
const tasks = [
    { name: "Task A", start: 2, end: 10, priority: "high" },
    { name: "Task B", start: null, end: 15, priority: "low" } // Single day marker
];

function initGantt() {
    const container = document.getElementById('gantt-container');
    const today = new Date().getDate();

    // 1. Create Today's Line
    const todayLine = document.createElement('div');
    todayLine.className = 'today-line';
    todayLine.style.gridColumn = today;
    container.appendChild(todayLine);

    // 2. Render Task Bars
    tasks.forEach(task => {
        const bar = document.createElement('div');
        bar.className = `task-bar ${task.priority}`;
        bar.innerText = task.name;
        
        // Logic: if no start date, show as single-day marker on due date
        const start = task.start || task.end;
        bar.style.gridColumn = `${start} / ${task.end + 1}`;
        container.appendChild(bar);
    });
}

// --- DRAG AND DROP LOGIC (No Libraries) ---
let draggedElement = null;
let placeholder = null;

function startDrag(e) {
    draggedElement = e.target;
    
    // Create Placeholder
    placeholder = draggedElement.cloneNode(true);
    placeholder.classList.add('placeholder');
    placeholder.style.visibility = 'hidden'; 
    draggedElement.parentNode.insertBefore(placeholder, draggedElement);

    // Setup Drag Styling
    draggedElement.classList.add('dragging');
    draggedElement.setPointerCapture(e.pointerId);

    // Listen for movement
    draggedElement.onpointermove = (moveEvent) => {
        const x = moveEvent.clientX - 50; // Offset for cursor center
        const y = moveEvent.clientY - 20;
        draggedElement.style.position = 'fixed';
        draggedElement.style.left = `${x}px`;
        draggedElement.style.top = `${y}px`;
    };

    draggedElement.onpointerup = (upEvent) => {
        draggedElement.onpointermove = null;
        draggedElement.releasePointerCapture(upEvent.pointerId);
        finalizeDrop(upEvent);
    };
}

function finalizeDrop(e) {
    const dropTarget = document.elementFromPoint(e.clientX, e.clientY).closest('.column');
    
    if (dropTarget) {
        dropTarget.appendChild(draggedElement);
    }
    
    // Reset styles
    draggedElement.classList.remove('dragging');
    draggedElement.style.position = 'static';
    if (placeholder) placeholder.remove();
    draggedElement = null;
}

window.onload = initGantt;