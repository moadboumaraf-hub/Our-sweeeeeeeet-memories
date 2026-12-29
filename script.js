
/* =========================================
   OUR LITTLE MEMORIES
   Main JavaScript
   ========================================= */

/*
    ========================================
    ADD YOUR MEMORIES HERE
    ========================================

    To add a memory, copy this structure:

    {
        image: "YOUR_DIRECT_IMAGE_URL",
        title: "Your memory title",
        date: "2026-12-25",
        description: "Write something beautiful here."
    }

    Separate memories with commas.

    IMPORTANT:
    Use a direct, publicly accessible image URL.
*/

const memories = [

    // Example:

    
    {
        image: "first-meet.jpg",
        title: "Our first meet ",
        date: "2026-12-10",
        description: "A little moment that means so much to us"
    },

        {
        image: "love.jpg",
        title: "Our first I LOVE U  ",
        date: "2026-12-14",
        description: "saying it from the hart makes it more special"
    },
    

];


/* =========================================
   ELEMENTS
   ========================================= */

const memoriesGrid = document.getElementById("memories-grid");

const memoryCount = document.getElementById("memory-count");

const emptyState = document.getElementById("empty-state");

const modal = document.getElementById("memory-modal");

const modalBackdrop = document.getElementById("modal-backdrop");

const closeModalButton = document.getElementById("close-modal");

const modalImage = document.getElementById("modal-image");

const modalDate = document.getElementById("modal-date");

const modalTitle = document.getElementById("modal-title");

const modalDescription = document.getElementById("modal-description");

/* =========================================
   FORMAT DATE
   ========================================= */

function formatDate(dateString) {

    const date = new Date(dateString + "T00:00:00");

    if (Number.isNaN(date.getTime())) {
        return dateString;
    }

    return date.toLocaleDateString("en-US", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });

}

/* =========================================
   DISPLAY MEMORIES
   ========================================= */

function displayMemories() {

    memoriesGrid.innerHTML = "";

    // Update memory counter
    memoryCount.textContent = memories.length;

    // Show empty state if there are no memories
    if (memories.length === 0) {

        emptyState.style.display = "block";

        return;

    }

    emptyState.style.display = "none";

    // Create a copy and sort by newest date
    const sortedMemories = [...memories].sort((a, b) => {

        return new Date(b.date) - new Date(a.date);

    });

    sortedMemories.forEach((memory, index) => {

        const card = document.createElement("article");

        card.className = "memory-card";

        card.style.animationDelay = `${index * 0.12}s`;

        // Image wrapper
        const imageWrapper = document.createElement("div");

        imageWrapper.className = "memory-image-wrapper";

        // Memory image
        const image = document.createElement("img");

        image.className = "memory-image";

        image.src = memory.image;

        image.alt = memory.title || "Our memory";

        image.loading = "lazy";

        imageWrapper.appendChild(image);

        // Details container
        const details = document.createElement("div");

        details.className = "memory-details";

        // Date
        const date = document.createElement("p");

        date.className = "memory-date";

        date.textContent = formatDate(memory.date);

        // Title
        const title = document.createElement("h3");

        title.className = "memory-title";

        title.textContent = memory.title;

        // Description
        const description = document.createElement("p");

        description.className = "memory-description";

        description.textContent = memory.description || "";

        // Decorative heart
        const decoration = document.createElement("span");

        decoration.className = "memory-card-decoration";

        decoration.textContent = "♡";

        // Build card
        details.appendChild(date);

        details.appendChild(title);

        if (memory.description) {
            details.appendChild(description);
        }

        details.appendChild(decoration);

        card.appendChild(imageWrapper);

        card.appendChild(details);

        // Open memory when clicked
        card.addEventListener("click", () => {

            openMemory(memory);

        });

        memoriesGrid.appendChild(card);

    });

}

/* =========================================
   OPEN MEMORY
   ========================================= */

function openMemory(memory) {

    modalImage.src = memory.image;

    modalImage.alt = memory.title || "Our memory";

    modalDate.textContent = formatDate(memory.date);

    modalTitle.textContent = memory.title;

    modalDescription.textContent = memory.description || "";

    // Show modal
    modal.classList.add("active");

    // Prevent background scrolling
    document.body.style.overflow = "hidden";

}

/* =========================================
   CLOSE MEMORY
   ========================================= */

function closeMemory() {

    modal.classList.remove("active");

    document.body.style.overflow = "";

    // Clear image after closing animation
    setTimeout(() => {

        if (!modal.classList.contains("active")) {

            modalImage.src = "";

        }

    }, 400);

}

/* =========================================
   MODAL EVENTS
   ========================================= */

closeModalButton.addEventListener("click", closeMemory);

modalBackdrop.addEventListener("click", closeMemory);

// Close with Escape key
document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

        closeMemory();

    }

});

/* =========================================
   FLOATING PARTICLES
   ========================================= */

function createParticles() {

    const container = document.getElementById("particles");

    const symbols = ["✧", "♡", "·", "✦"];

    const particleCount = 22;

    for (let i = 0; i < particleCount; i++) {

        const particle = document.createElement("span");

        particle.className = "particle";

        particle.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        // Random horizontal position
        particle.style.left = Math.random() * 100 + "%";

        // Random animation duration
        particle.style.animationDuration =
            (12 + Math.random() * 18) + "s";

        // Random delay
        particle.style.animationDelay =
            (Math.random() * 15) + "s";

        // Random size
        particle.style.fontSize =
            (8 + Math.random() * 12) + "px";

        container.appendChild(particle);

    }

}

/* =========================================
   INITIALIZE WEBSITE
   ========================================= */

function initializeWebsite() {

    displayMemories();

    createParticles();

}

// Start everything
document.addEventListener("DOMContentLoaded", initializeWebsite);
