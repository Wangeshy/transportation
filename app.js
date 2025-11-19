// ======================
// Transportation Dashboard App
// ======================

// Initialize the dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    renderPages(pages);
    initializeFilters();
    initializeModalEvents();
});

// ======================
// Render Functions
// ======================

/**
 * Render all page cards to the grid
 * @param {Array} pagesToRender - Array of page objects to display
 */
function renderPages(pagesToRender) {
    const grid = document.getElementById('pagesGrid');
    grid.innerHTML = '';

    if (pagesToRender.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="11" cy="11" r="8"/>
                    <path d="M21 21l-4.35-4.35"/>
                </svg>
                <h3>No Pages Found</h3>
                <p>No pages match the selected transportation type.</p>
            </div>
        `;
        return;
    }

    pagesToRender.forEach((page, index) => {
        const card = createPageCard(page, index);
        grid.appendChild(card);
    });
}

/**
 * Create a single page card element
 * @param {Object} page - Page data object
 * @param {number} index - Index for animation delay
 * @returns {HTMLElement} The card element
 */
function createPageCard(page, index) {
    const card = document.createElement('div');
    card.className = 'page-card';
    card.setAttribute('data-transport', page.transportationType);
    card.style.animationDelay = `${index * 0.05}s`;

    card.innerHTML = `
        <div class="card-icon">
            ${transportIcons[page.transportationType]}
        </div>
        <div class="card-content">
            <h3 class="card-title">${page.name}</h3>
            <span class="transport-badge ${page.transportationType}">
                ${transportNames[page.transportationType]}
            </span>
            <p class="card-description">${truncateText(page.description, 80)}</p>
        </div>
        <div class="card-actions">
            <button class="btn btn-primary" onclick="showDetails(${page.id})">
                View Details
            </button>
            ${page.url ? `
                <a href="${page.url}" class="btn btn-secondary" target="_blank">
                    Visit Page
                </a>
            ` : ''}
        </div>
    `;

    return card;
}

// ======================
// Filter Functions
// ======================

/**
 * Initialize filter button event listeners
 */
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter and render pages
            if (filter === 'all') {
                renderPages(pages);
            } else {
                const filteredPages = pages.filter(page => page.transportationType === filter);
                renderPages(filteredPages);
            }
        });
    });
}

// ======================
// Modal Functions
// ======================

/**
 * Initialize modal event listeners
 */
function initializeModalEvents() {
    // Close modal when clicking outside
    document.getElementById('detailModal').addEventListener('click', function(e) {
        if (e.target === this) {
            closeModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
}

/**
 * Show page details in modal
 * @param {number} pageId - ID of the page to show
 */
function showDetails(pageId) {
    const page = pages.find(p => p.id === pageId);
    if (!page) return;

    const modal = document.getElementById('detailModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');

    modalTitle.textContent = page.name;
    modalBody.innerHTML = `
        <div class="modal-icon-wrapper">
            <div class="modal-icon" style="stroke: var(--${page.transportationType}-color);">
                ${transportIcons[page.transportationType]}
            </div>
            <span class="transport-badge ${page.transportationType}">
                ${transportNames[page.transportationType]}
            </span>
        </div>
        <div class="modal-section">
            <h4>Description</h4>
            <p>${page.description}</p>
        </div>
        ${page.url ? `
            <div class="modal-section">
                <h4>URL</h4>
                <a href="${page.url}" target="_blank">
                    ${page.url}
                </a>
            </div>
        ` : ''}
    `;

    modal.classList.add('active');
}

/**
 * Close the modal
 */
function closeModal() {
    const modal = document.getElementById('detailModal');
    modal.classList.remove('active');
}

// ======================
// Utility Functions
// ======================

/**
 * Truncate text to a specific length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} Truncated text
 */
function truncateText(text, maxLength) {
    if (text.length <= maxLength) return text;
    return text.substr(0, maxLength) + '...';
}

// ======================
// Public API Functions
// ======================

/**
 * Add a new page to the dashboard
 * @param {string} name - Page name
 * @param {string} description - Page description
 * @param {string} transportationType - Transportation type
 * @param {string} url - Optional URL
 * @returns {number} New page ID
 */
function addPage(name, description, transportationType, url = '') {
    const newId = Math.max(...pages.map(p => p.id), 0) + 1;
    pages.push({
        id: newId,
        name,
        description,
        transportationType,
        url
    });
    
    // Re-render with current filter
    const activeFilter = document.querySelector('.filter-btn.active');
    const filter = activeFilter ? activeFilter.getAttribute('data-filter') : 'all';
    
    if (filter === 'all' || filter === transportationType) {
        renderPages(filter === 'all' ? pages : pages.filter(p => p.transportationType === filter));
    }
    
    return newId;
}

/**
 * Remove a page from the dashboard
 * @param {number} pageId - ID of page to remove
 * @returns {boolean} Success status
 */
function removePage(pageId) {
    const index = pages.findIndex(p => p.id === pageId);
    if (index > -1) {
        pages.splice(index, 1);
        
        // Re-render
        const activeFilter = document.querySelector('.filter-btn.active');
        const filter = activeFilter ? activeFilter.getAttribute('data-filter') : 'all';
        renderPages(filter === 'all' ? pages : pages.filter(p => p.transportationType === filter));
        
        return true;
    }
    return false;
}

/**
 * Update an existing page
 * @param {number} pageId - ID of page to update
 * @param {Object} updates - Object with properties to update
 * @returns {boolean} Success status
 */
function updatePage(pageId, updates) {
    const page = pages.find(p => p.id === pageId);
    if (page) {
        Object.assign(page, updates);
        
        // Re-render
        const activeFilter = document.querySelector('.filter-btn.active');
        const filter = activeFilter ? activeFilter.getAttribute('data-filter') : 'all';
        renderPages(filter === 'all' ? pages : pages.filter(p => p.transportationType === filter));
        
        return true;
    }
    return false;
}

/**
 * Get all pages
 * @returns {Array} Array of all pages
 */
function getAllPages() {
    return [...pages];
}

/**
 * Get page by ID
 * @param {number} pageId - Page ID
 * @returns {Object|undefined} Page object or undefined
 */
function getPageById(pageId) {
    return pages.find(p => p.id === pageId);
}
