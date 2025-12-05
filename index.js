document.addEventListener('DOMContentLoaded', function() {
    // Get all elements
    const pricingBoxes = document.querySelectorAll('.pricing-box');
    const checkboxes = document.querySelectorAll('.unit-checkbox');
    const pricingContainer = document.querySelector('.pricing-container');
    
    // Function to update total price
    function updateTotal() {
        const activeBox = document.querySelector('.pricing-box.active');
        if (activeBox) {
            const currentPrice = activeBox.querySelector('.current-price').textContent;
            const totalAmount = document.querySelector('.total-amount');
            if (totalAmount) {
                totalAmount.textContent = currentPrice;
            }
        }
    }
    
    // Function to ensure no scrolling
    function preventScrolling() {
        // Set body to prevent scrolling
        document.body.style.overflow = 'hidden';
        document.body.style.height = '100vh';
        
        // Ensure container doesn't cause scrolling
        const container = document.querySelector('.container');
        container.style.maxHeight = 'calc(100vh - 20px)';
        
        // Adjust pricing container max height based on content
        const headerHeight = document.querySelector('.main-header').offsetHeight;
        const summaryHeight = document.querySelector('.order-summary').offsetHeight;
        const availableHeight = window.innerHeight - headerHeight - summaryHeight - 40;
        
        pricingContainer.style.maxHeight = availableHeight + 'px';
    }
    
    // Function to expand/collapse boxes
    function toggleBox(boxId) {
        // Collapse all boxes
        pricingBoxes.forEach(box => {
            const content = box.querySelector('.box-content');
            const checkbox = box.querySelector('.unit-checkbox');
            
            box.classList.remove('active');
            content.classList.remove('expanded');
            checkbox.checked = false;
        });
        
        // Expand selected box
        const selectedBox = document.getElementById(boxId);
        if (selectedBox) {
            selectedBox.classList.add('active');
            const content = selectedBox.querySelector('.box-content');
            content.classList.add('expanded');
            
            const checkbox = selectedBox.querySelector('.unit-checkbox');
            checkbox.checked = true;
            
            updateTotal();
            
            // Scroll the selected box into view (smoothly within container)
            selectedBox.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
        }
    }
    
    // Event listeners for checkboxes
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('click', function(e) {
            e.stopPropagation();
            const boxId = this.closest('.pricing-box').id;
            toggleBox(boxId);
        });
    });
    
    // Event listeners for box headers
    pricingBoxes.forEach(box => {
        const header = box.querySelector('.box-header');
        header.addEventListener('click', function(e) {
            if (e.target.type === 'checkbox') return;
            const boxId = box.id;
            toggleBox(boxId);
        });
    });
    
    // Add to Cart button
    const addToCartBtn = document.getElementById('addToCart');
    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', function() {
            const activeBox = document.querySelector('.pricing-box.active');
            if (activeBox) {
                const unitCount = activeBox.dataset.unit;
                const currentPrice = activeBox.querySelector('.current-price').textContent;
                
                alert(`Added to Cart!\n\n${unitCount} Unit(s)\nTotal: ${currentPrice}`);
            }
        });
    }
    
    // Initialize with Box 2 expanded
    const defaultBox = document.getElementById('box-2');
    if (defaultBox) {
        defaultBox.classList.add('active');
        const content = defaultBox.querySelector('.box-content');
        if (content) {
            content.classList.add('expanded');
        }
    }
    
    // Initialize total and prevent scrolling
    updateTotal();
    preventScrolling();
    
    // Adjust on window resize
    window.addEventListener('resize', preventScrolling);
    
    // Update total when options change
    document.querySelectorAll('select').forEach(select => {
        select.addEventListener('change', updateTotal);
    });
});