// Main application logic and navigation

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Set up navigation
    setupNavigation();
    
    // Load default menu items if localStorage is empty
    if (!localStorage.getItem('menuItems')) {
        initializeDefaultMenu();
    }
    
    // Load menu items and display
    if (typeof loadMenuItems === 'function') {
        loadMenuItems();
    }
    
    // Initialize cart
    if (typeof loadCart === 'function') {
        loadCart();
    }
}

function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.section');
    
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetSection = button.getAttribute('data-section');
            
            // Remove active class from all buttons and sections
            navButtons.forEach(btn => btn.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            // Add active class to clicked button and corresponding section
            button.classList.add('active');
            document.getElementById(`${targetSection}-section`).classList.add('active');
        });
    });
}

function initializeDefaultMenu() {
    const defaultMenu = [
        { id: 1, name: "Idly", price: 25, image: "https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?w=400" },
        { id: 2, name: "Puttu", price: 30, image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400" },
        { id: 3, name: "Poori", price: 40, image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400" },
        { id: 4, name: "Coffee", price: 20, image: "https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=400" },
        { id: 5, name: "Dosai", price: 35, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=400" },
        { id: 6, name: "Vada", price: 30, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400" },
        { id: 7, name: "Pazhampori", price: 25, image: "https://images.unsplash.com/photo-1574085733277-851d9d856a3a?w=400" }
    ];
    
    localStorage.setItem('menuItems', JSON.stringify(defaultMenu));
}

// Utility function to generate unique IDs
function generateId() {
    return Date.now() + Math.random();
}

