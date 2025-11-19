// Transportation Dashboard JavaScript

document.addEventListener('DOMContentLoaded', function() {
    initializeFilters();
    initializeCardAnimations();
});

/**
 * Initialize filter buttons for transportation types
 */
function initializeFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const pageCards = document.querySelectorAll('.page-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active state
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Filter cards
            filterCards(pageCards, filter);
        });
    });
}

/**
 * Filter cards based on transportation type
 * @param {NodeList} cards - All page cards
 * @param {string} filter - Transportation type to filter by
 */
function filterCards(cards, filter) {
    cards.forEach(card => {
        const transportType = card.getAttribute('data-transport');
        
        if (filter === 'all' || transportType === filter) {
            card.style.display = 'flex';
            card.style.animation = 'fadeIn 0.3s ease-out';
        } else {
            card.style.display = 'none';
        }
    });
    
    // Check if any cards are visible
    const visibleCards = document.querySelectorAll('.page-card[style*="display: flex"], .page-card:not([style*="display"])');
    const grid = document.querySelector('.pages-grid');
    
    // Show empty state if no cards match filter
    let emptyState = document.querySelector('.filter-empty-state');
    if (visibleCards.length === 0) {
        if (!emptyState) {
            emptyState = document.createElement('div');
            emptyState.className = 'empty-state filter-empty-state';
            emptyState.innerHTML = `
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <circle cx="11" cy="11" r="8"/>
                    <path d="M21 21l-4.35-4.35"/>
                </svg>
                <h3>No Pages Found</h3>
                <p>No pages match the selected transportation type.</p>
            `;
            grid.appendChild(emptyState);
        }
        emptyState.style.display = 'block';
    } else if (emptyState) {
        emptyState.style.display = 'none';
    }
}

/**
 * Initialize staggered animations for cards
 */
function initializeCardAnimations() {
    const cards = document.querySelectorAll('.page-card');
    
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.05}s`;
    });
}

/**
 * Get transportation icon SVG dynamically
 * @param {string} type - Transportation type
 * @returns {string} SVG markup
 */
function getTransportIcon(type) {
    const icons = {
        bicycle: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <circle cx="5" cy="17" r="3"/>
                <circle cx="19" cy="17" r="3"/>
                <path d="M5 17l7-5 7 5"/>
                <path d="M12 12V5l4 4"/>
            </svg>
        `,
        car: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M5 17h14v-5H5v5z"/>
                <path d="M6 12l1.5-4h9L18 12"/>
                <circle cx="7.5" cy="17" r="1.5"/>
                <circle cx="16.5" cy="17" r="1.5"/>
            </svg>
        `,
        train: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <rect x="4" y="3" width="16" height="16" rx="2"/>
                <path d="M4 11h16"/>
                <path d="M12 3v8"/>
                <circle cx="8" cy="15" r="1"/>
                <circle cx="16" cy="15" r="1"/>
                <path d="M8 19l-2 3"/>
                <path d="M16 19l2 3"/>
            </svg>
        `,
        walk: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <circle cx="12" cy="4" r="2"/>
                <path d="M12 6v4l3 2"/>
                <path d="M9 10l3 2"/>
                <path d="M12 12v4"/>
                <path d="M9 22l3-6"/>
                <path d="M15 22l-3-6"/>
            </svg>
        `,
        airplane: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M12 2L8 8h3v6H8l4 6 4-6h-3V8h3L12 2z" transform="rotate(90 12 12)"/>
                <path d="M3 12h4"/>
                <path d="M17 12h4"/>
            </svg>
        `,
        bus: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <rect x="4" y="4" width="16" height="14" rx="2"/>
                <path d="M4 10h16"/>
                <circle cx="8" cy="15" r="1"/>
                <circle cx="16" cy="15" r="1"/>
            </svg>
        `,
        boat: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <path d="M2 20c2-2 4-2 6-2s4 0 6 2c2-2 4-2 6-2"/>
                <path d="M4 18l8-14 8 14"/>
                <path d="M12 4v10"/>
            </svg>
        `,
        motorcycle: `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                <circle cx="5" cy="17" r="3"/>
                <circle cx="19" cy="17" r="3"/>
                <path d="M5 17h6l4-7h4"/>
                <path d="M11 17l4-7"/>
            </svg>
        `
    };
    
    return icons[type] || icons.car;
}

/**
 * Create a page card element dynamically
 * @param {Object} pageData - Page data object
 * @returns {HTMLElement} Page card element
 */
function createPageCard(pageData) {
    const card = document.createElement('div');
    card.className = 'page-card';
    card.setAttribute('data-transport', pageData.transportation_type);
    
    card.innerHTML = `
        <div class="card-icon">
            ${getTransportIcon(pageData.transportation_type)}
        </div>
        <div class="card-content">
            <h3 class="card-title">${pageData.name}</h3>
            <span class="transport-badge ${pageData.transportation_type}">
                ${pageData.transportation_display}
            </span>
            ${pageData.description ? `<p class="card-description">${pageData.description}</p>` : ''}
        </div>
        <div class="card-actions">
            <a href="/page/${pageData.id}/" class="btn btn-primary">View Details</a>
            ${pageData.url ? `<a href="${pageData.url}" class="btn btn-secondary" target="_blank">Visit Page</a>` : ''}
        </div>
    `;
    
    return card;
}

/**
 * Load pages from API and render them
 * Can be used for dynamic loading without page refresh
 */
async function loadPagesFromAPI() {
    try {
        const response = await fetch('/api/pages/');
        const data = await response.json();
        
        const grid = document.querySelector('.pages-grid');
        grid.innerHTML = '';
        
        if (data.pages.length === 0) {
            grid.innerHTML = `
                <div class="empty-state">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                        <path d="M12 2L8 8h3v6H8l4 6 4-6h-3V8h3L12 2z"/>
                    </svg>
                    <h3>No Pages Found</h3>
                    <p>Add some pages to see them displayed here with their transportation icons.</p>
                </div>
            `;
            return;
        }
        
        data.pages.forEach(pageData => {
            const card = createPageCard(pageData);
            grid.appendChild(card);
        });
        
        initializeCardAnimations();
        
    } catch (error) {
        console.error('Error loading pages:', error);
    }
}
