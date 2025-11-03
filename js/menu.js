// Menu display and CRUD operations

let menuItems = [];
let editingItemId = null;

// Load menu items from localStorage
function loadMenuItems() {
    const stored = localStorage.getItem('menuItems');
    if (stored) {
        menuItems = JSON.parse(stored);
    }
    displayMenu();
    displayManageMenu();
}

// Save menu items to localStorage
function saveMenuItems() {
    localStorage.setItem('menuItems', JSON.stringify(menuItems));
}

// Display menu items in the menu section
function displayMenu() {
    const menuGrid = document.getElementById('menu-grid');
    if (!menuGrid) return;
    
    menuGrid.innerHTML = '';
    
    menuItems.forEach(item => {
        const menuItemCard = document.createElement('div');
        menuItemCard.className = 'menu-item';
        menuItemCard.onclick = () => addToCart(item.id);
        
        menuItemCard.innerHTML = `
            <img src="${item.image || 'https://via.placeholder.com/250x200?text=' + item.name}" 
                 alt="${item.name}" 
                 class="menu-item-image"
                 onerror="this.src='https://via.placeholder.com/250x200?text=${item.name}'">
            <div class="menu-item-info">
                <div class="menu-item-name">${item.name}</div>
                <div class="menu-item-price">₹${item.price.toFixed(2)}</div>
            </div>
        `;
        
        menuGrid.appendChild(menuItemCard);
    });
}

// Display menu items in the manage menu section
function displayManageMenu() {
    const manageMenuGrid = document.getElementById('manage-menu-grid');
    if (!manageMenuGrid) return;
    
    manageMenuGrid.innerHTML = '';
    
    if (menuItems.length === 0) {
        manageMenuGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #999; padding: 40px;">No menu items yet. Add your first item using the form!</p>';
        return;
    }
    
    menuItems.forEach(item => {
        const manageItem = document.createElement('div');
        manageItem.className = 'manage-menu-item';
        
        manageItem.innerHTML = `
            <img src="${item.image || 'https://via.placeholder.com/250x200?text=' + item.name}" 
                 alt="${item.name}" 
                 class="manage-menu-item-image"
                 onerror="this.src='https://via.placeholder.com/250x200?text=${item.name}'">
            <div class="manage-menu-item-info">
                <h4>${item.name}</h4>
                <p>₹${item.price.toFixed(2)}</p>
            </div>
            <div class="manage-menu-item-actions">
                <button class="btn-edit" onclick="editMenuItem(${item.id})">Edit</button>
                <button class="btn-delete" onclick="deleteMenuItem(${item.id})">Delete</button>
            </div>
        `;
        
        manageMenuGrid.appendChild(manageItem);
    });
}

// Show success message
function showSuccessMessage(message) {
    // Remove existing success message if any
    const existingMsg = document.getElementById('success-message');
    if (existingMsg) {
        existingMsg.remove();
    }
    
    // Create success message element
    const successMsg = document.createElement('div');
    successMsg.id = 'success-message';
    successMsg.className = 'success-message';
    successMsg.innerHTML = `
        <div class="success-content">
            <span class="success-icon">✓</span>
            <span class="success-text">${message}</span>
        </div>
    `;
    
    // Insert at the beginning of the form card
    const formCard = document.querySelector('.manage-menu-form-card');
    if (formCard) {
        formCard.insertBefore(successMsg, formCard.firstChild.nextSibling);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            successMsg.style.opacity = '0';
            successMsg.style.transform = 'translateY(-10px)';
            setTimeout(() => {
                if (successMsg.parentNode) {
                    successMsg.remove();
                }
            }, 300);
        }, 3000);
    }
}

// Add new menu item
function addMenuItem(name, price, image) {
    const newItem = {
        id: Date.now() + Math.random(),
        name: name.trim(),
        price: parseFloat(price),
        image: image.trim() || 'https://via.placeholder.com/250x200?text=' + name.trim()
    };
    
    menuItems.push(newItem);
    saveMenuItems();
    displayMenu();
    displayManageMenu();
    
    // Show success message
    showSuccessMessage('Item added successfully!');
    
    // Clear form
    resetForm();
}

// Edit menu item
function editMenuItem(id) {
    const item = menuItems.find(m => m.id === id);
    if (!item) return;
    
    editingItemId = id;
    document.getElementById('menu-item-id').value = id;
    document.getElementById('menu-item-name').value = item.name;
    document.getElementById('menu-item-price').value = item.price;
    
    // Show image preview if it exists
    if (item.image) {
        const previewWrapper = document.getElementById('image-preview-wrapper');
        const previewImg = document.getElementById('image-preview');
        if (previewWrapper && previewImg) {
            previewImg.src = item.image;
            previewWrapper.style.display = 'block';
            // Clear file input
            const fileInput = document.getElementById('menu-item-image-upload');
            if (fileInput) fileInput.value = '';
        }
        // Only set URL input if it's a URL (not base64)
        if (!item.image.startsWith('data:')) {
            document.getElementById('menu-item-image').value = item.image;
        } else {
            document.getElementById('menu-item-image').value = '';
        }
    }
    
    // Scroll to form
    document.getElementById('manage-menu-section').scrollIntoView({ behavior: 'smooth' });
}

// Update menu item
function updateMenuItem(id, name, price, image) {
    const index = menuItems.findIndex(m => m.id === id);
    if (index === -1) return;
    
    menuItems[index] = {
        id: id,
        name: name.trim(),
        price: parseFloat(price),
        image: image.trim() || 'https://via.placeholder.com/250x200?text=' + name.trim()
    };
    
    saveMenuItems();
    displayMenu();
    displayManageMenu();
    resetForm();
    
    // Note: Success message is shown by the form submission handler
}

// Delete menu item
function deleteMenuItem(id) {
    if (confirm('Are you sure you want to delete this item?')) {
        menuItems = menuItems.filter(m => m.id !== id);
        saveMenuItems();
        displayMenu();
        displayManageMenu();
    }
}

// Reset form
function resetForm() {
    editingItemId = null;
    document.getElementById('menu-form').reset();
    document.getElementById('menu-item-id').value = '';
    
    // Clear image preview
    const previewWrapper = document.getElementById('image-preview-wrapper');
    const previewImg = document.getElementById('image-preview');
    if (previewWrapper && previewImg) {
        previewImg.src = '';
        previewWrapper.style.display = 'none';
    }
    
    // Clear file input
    const fileInput = document.getElementById('menu-item-image-upload');
    if (fileInput) fileInput.value = '';
}

// Convert file to base64
function convertFileToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

// Handle image upload
async function handleImageUpload(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    // Validate file type
    if (!file.type.startsWith('image/')) {
        alert('Please select an image file');
        return;
    }
    
    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
    }
    
    try {
        const base64 = await convertFileToBase64(file);
        const previewWrapper = document.getElementById('image-preview-wrapper');
        const previewImg = document.getElementById('image-preview');
        const urlInput = document.getElementById('menu-item-image');
        
        if (previewWrapper && previewImg) {
            previewImg.src = base64;
            previewWrapper.style.display = 'block';
            // Clear URL input since we're using uploaded image
            if (urlInput) urlInput.value = '';
        }
    } catch (error) {
        console.error('Error converting image:', error);
        alert('Error processing image. Please try again.');
    }
}

// Remove image preview
function removeImagePreview() {
    const previewWrapper = document.getElementById('image-preview-wrapper');
    const previewImg = document.getElementById('image-preview');
    const fileInput = document.getElementById('menu-item-image-upload');
    
    if (previewWrapper && previewImg) {
        previewImg.src = '';
        previewWrapper.style.display = 'none';
    }
    
    if (fileInput) fileInput.value = '';
}

// Handle form submission
document.addEventListener('DOMContentLoaded', () => {
    const menuForm = document.getElementById('menu-form');
    if (menuForm) {
        menuForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const id = document.getElementById('menu-item-id').value;
            const name = document.getElementById('menu-item-name').value;
            const price = document.getElementById('menu-item-price').value;
            const urlInput = document.getElementById('menu-item-image').value;
            const previewImg = document.getElementById('image-preview');
            
            // Get image from preview (base64) or URL input
            let image = '';
            if (previewImg && previewImg.src && previewImg.src.startsWith('data:')) {
                // Use uploaded image (base64)
                image = previewImg.src;
            } else if (urlInput.trim()) {
                // Use URL
                image = urlInput.trim();
            } else {
                // Default placeholder
                image = 'https://via.placeholder.com/250x200?text=' + name.trim();
            }
            
            if (editingItemId) {
                updateMenuItem(parseFloat(id), name, price, image);
                showSuccessMessage('Item updated successfully!');
            } else {
                addMenuItem(name, price, image);
            }
        });
    }
    
    const cancelBtn = document.getElementById('cancel-edit-btn');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', resetForm);
    }
    
    // Image upload handler
    const fileInput = document.getElementById('menu-item-image-upload');
    if (fileInput) {
        fileInput.addEventListener('change', handleImageUpload);
    }
    
    // Remove preview button
    const removePreviewBtn = document.getElementById('remove-image-preview');
    if (removePreviewBtn) {
        removePreviewBtn.addEventListener('click', removeImagePreview);
    }
});

// Expose functions globally for onclick handlers
window.editMenuItem = editMenuItem;
window.deleteMenuItem = deleteMenuItem;

