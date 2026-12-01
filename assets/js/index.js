/**
 * JavaScript for the homepage
 */

// When DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Attach search functionality to the main search bar
    const searchInput = document.getElementById('search-tools');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            
            // If search term is empty, show all tools in their categories
            if (!searchTerm) {
                resetToolsDisplay();
                return;
            }
            
            // Hide all category sections first
            const categories = document.querySelectorAll('.tools-section section');
            categories.forEach(category => {
                category.style.display = 'none';
            });
            
            // Create a section for search results if it doesn't exist
            let searchResultsSection = document.getElementById('search-results-section');
            if (!searchResultsSection) {
                searchResultsSection = document.createElement('section');
                searchResultsSection.id = 'search-results-section';
                searchResultsSection.className = 'mb-5';
                searchResultsSection.innerHTML = `
                    <h2 class="border-bottom pb-2 mb-4">Search Results</h2>
                    <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4" id="search-results-container"></div>
                `;
                document.querySelector('.tools-section').prepend(searchResultsSection);
            } else {
                searchResultsSection.style.display = 'block';
            }
            
            // Filter tools based on search term
            const filteredTools = toolsData.filter(tool => 
                tool.name.toLowerCase().includes(searchTerm) || 
                tool.description.toLowerCase().includes(searchTerm) ||
                (tool.tags && tool.tags.some(tag => tag.toLowerCase().includes(searchTerm)))
            );
            
            // Display filtered tools in search results
            const searchResultsContainer = document.getElementById('search-results-container');
            if (searchResultsContainer) {
                searchResultsContainer.innerHTML = '';
                
                if (filteredTools.length === 0) {
                    searchResultsContainer.innerHTML = '<div class="col-12 text-center"><p class="text-muted">No tools found matching your search.</p></div>';
                } else {
                    filteredTools.forEach(tool => {
                        searchResultsContainer.appendChild(createToolCard(tool));
                    });
                }
            }
        });
        
        // Add event listener for the search button
        const searchButton = searchInput.nextElementSibling;
        if (searchButton) {
            searchButton.addEventListener('click', function() {
                // Trigger the input event to perform the search
                const event = new Event('input', {
                    bubbles: true,
                    cancelable: true,
                });
                searchInput.dispatchEvent(event);
            });
        }
    }
    
    // Populate all tool categories
    populateToolCategories();
});

// Function to reset the display of tools to their original categories
function resetToolsDisplay() {
    // Hide search results section if it exists
    const searchResultsSection = document.getElementById('search-results-section');
    if (searchResultsSection) {
        searchResultsSection.style.display = 'none';
    }
    
    // Show all category sections
    const categories = document.querySelectorAll('.tools-section section');
    categories.forEach(category => {
        category.style.display = 'block';
    });
}

// Function to populate all tool categories
function populateToolCategories() {
    // Get all tool containers
    const toolContainers = document.querySelectorAll('.tools-container');
    
    // Process each container
    toolContainers.forEach(container => {
        const category = container.getAttribute('data-category');
        
        // Filter tools by category
        const categoryTools = toolsData.filter(tool => tool.category === category);
        
        // Skip if no tools in this category
        if (categoryTools.length === 0) return;
        
        // Clear any existing content
        container.innerHTML = '';
        
        // Add tools to the container
        categoryTools.forEach(tool => {
            container.appendChild(createToolCard(tool));
        });
    });
}

// Function to create a tool card
function createToolCard(tool) {
    const col = document.createElement('div');
    col.className = 'col';
    
    col.innerHTML = `
        <div class="card h-100 tool-card">
            <div class="card-body">
                <div class="text-center mb-3">
                    <i class="${tool.icon} card-icon"></i>
                </div>
                <h5 class="card-title">${tool.name}</h5>
                <p class="card-text">${tool.description}</p>
                <a href="${tool.url}" class="btn btn-primary w-100">Use Tool</a>
            </div>
        </div>
    `;
    
    return col;
} 