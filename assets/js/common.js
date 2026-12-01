/**
 * Common JavaScript functions for all pages
 */

// Determine the base URL for components based on the current page
function getBasePath() {
    // Check if we're on a tool page or the home page
    const path = window.location.pathname;
    if (path.includes('/tools/')) {
        return '../../';
    } else {
        return './';
    }
}

// Load header
function loadHeader() {
    const headerPlaceholder = document.getElementById('header-placeholder');
    if (headerPlaceholder) {
        const basePath = getBasePath();
        fetch(basePath + 'components/header.html')
            .then(response => response.text())
            .then(data => {
                headerPlaceholder.innerHTML = data;
                
                // Fix relative paths in header based on current page location
                fixRelativePaths();
                
                // Initialize Bootstrap components after header is loaded
                initBootstrapComponents();
            })
            .catch(error => {
                console.error('Error loading header:', error);
            });
    }
}

// Load footer
function loadFooter() {
    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) {
        const basePath = getBasePath();
        fetch(basePath + 'components/footer.html')
            .then(response => response.text())
            .then(data => {
                footerPlaceholder.innerHTML = data;
                
                // Fix relative paths in footer based on current page location
                fixRelativePaths();
            })
            .catch(error => {
                console.error('Error loading footer:', error);
            });
    }
}

// Fix relative paths in links based on current page location
function fixRelativePaths() {
    const basePath = getBasePath();
    
    // Don't run if we're on the homepage
    if (basePath === './') return;
    
    // Fix links that start with "tools/" or "index.html"
    const links = document.querySelectorAll('a[href^="tools/"], a[href="index.html"]');
    links.forEach(link => {
        if (link.getAttribute('href') === 'index.html') {
            link.setAttribute('href', basePath + 'index.html');
        } else if (link.getAttribute('href').startsWith('tools/')) {
            link.setAttribute('href', basePath + link.getAttribute('href'));
        }
    });
}

// Initialize Bootstrap components
function initBootstrapComponents() {
    // Initialize tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
    
    // Initialize popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
}

// Load components when the page is ready
document.addEventListener('DOMContentLoaded', function() {
    loadHeader();
    loadFooter();
    
    // Add event listener for the search bar in the header modal
    document.addEventListener('click', function(e) {
        if (e.target && e.target.id === 'modal-search-input') {
            attachSearchFunctionality(e.target);
        }
    });
});

// Attach search functionality to search input
function attachSearchFunctionality(searchInput) {
    if (!searchInput) return;
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const searchResults = document.getElementById('search-results');
        
        if (!searchTerm) {
            searchResults.innerHTML = '';
            return;
        }
        
        // Get tools data
        if (typeof toolsData !== 'undefined') {
            // Filter tools based on search term
            const filteredTools = toolsData.filter(tool => 
                tool.name.toLowerCase().includes(searchTerm) || 
                tool.description.toLowerCase().includes(searchTerm) ||
                (tool.tags && tool.tags.some(tag => tag.toLowerCase().includes(searchTerm)))
            );
            
            // Display results
            displaySearchResults(filteredTools, searchResults);
        } else {
            // If toolsData is not available, load it
            const basePath = getBasePath();
            
            fetch(basePath + 'assets/js/tools-data.js')
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Network response was not ok');
                    }
                    return response.text();
                })
                .then(jsCode => {
                    // Safely evaluate the JS code to get toolsData
                    eval(jsCode);
                    
                    // Filter tools based on search term
                    const filteredTools = toolsData.filter(tool => 
                        tool.name.toLowerCase().includes(searchTerm) || 
                        tool.description.toLowerCase().includes(searchTerm) ||
                        (tool.tags && tool.tags.some(tag => tag.toLowerCase().includes(searchTerm)))
                    );
                    
                    // Display results
                    displaySearchResults(filteredTools, searchResults);
                })
                .catch(error => {
                    console.error('Error loading tools data:', error);
                    searchResults.innerHTML = '<p class="text-danger">Error loading search data.</p>';
                });
        }
    });
}

// Display search results
function displaySearchResults(tools, resultsContainer) {
    if (!resultsContainer) return;
    
    if (tools.length === 0) {
        resultsContainer.innerHTML = '<p class="text-muted">No tools found.</p>';
        return;
    }
    
    // Limit to first 10 results to avoid overwhelming
    const limitedResults = tools.slice(0, 10);
    
    let html = '<ul class="list-group">';
    
    limitedResults.forEach(tool => {
        const basePath = getBasePath();
        const toolUrl = basePath + tool.url;
        
        html += `
            <li class="list-group-item">
                <a href="${toolUrl}" class="d-block">
                    <strong>${tool.name}</strong>
                </a>
                <small class="text-muted">${tool.description.slice(0, 60)}${tool.description.length > 60 ? '...' : ''}</small>
            </li>
        `;
    });
    
    if (tools.length > 10) {
        html += `
            <li class="list-group-item text-center text-primary">
                ${tools.length - 10} more results. Refine your search.
            </li>
        `;
    }
    
    html += '</ul>';
    resultsContainer.innerHTML = html;
} 