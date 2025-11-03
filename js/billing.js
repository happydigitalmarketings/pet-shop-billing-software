// Billing calculations and payment features

const TAX_RATE = 0.05; // 5% tax

// Helper function for QR fallback display
function showQRFallback(container, amount) {
    container.innerHTML = `
        <div style="border: 3px solid #667eea; padding: 30px; text-align: center; border-radius: 10px; background: white;">
            <div style="font-size: 48px; margin-bottom: 15px;">📱</div>
            <p style="font-size: 18px; font-weight: bold; color: #333; margin-bottom: 10px;">Payment QR Code</p>
            <p style="font-size: 24px; color: #667eea; font-weight: bold; margin: 15px 0;">₹${amount.toFixed(2)}</p>
            <p style="color: #666; margin-top: 10px;">Please scan to pay</p>
            <p style="font-size: 12px; color: #999; margin-top: 20px;">QR Scanner not available - Showing payment details</p>
        </div>
    `;
}

// Calculate bill
function calculateBill() {
    let subtotal = 0;
    
    // Get cart from localStorage
    const stored = localStorage.getItem('cart');
    if (stored) {
        const cart = JSON.parse(stored);
        cart.forEach(item => {
            subtotal += item.price * item.quantity;
        });
    }
    
    const tax = subtotal * TAX_RATE;
    const grandTotal = subtotal + tax;
    
    // Update bill display
    const subtotalEl = document.getElementById('subtotal');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('grand-total');
    
    if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `₹${tax.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `₹${grandTotal.toFixed(2)}`;
    
    return { subtotal, tax, grandTotal };
}

// Display QR Code
function displayQRCode() {
    const { grandTotal } = calculateBill();
    
    // Check if cart is empty
    const stored = localStorage.getItem('cart');
    if (!stored || JSON.parse(stored).length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const modal = document.getElementById('qr-modal');
    const qrcodeDiv = document.getElementById('qrcode');
    const qrTotalAmount = document.getElementById('qr-total-amount');
    
    if (!modal || !qrcodeDiv) return;
    
    // Update total amount
    if (qrTotalAmount) {
        qrTotalAmount.textContent = `₹${grandTotal.toFixed(2)}`;
    }
    
    // Clear previous QR code
    qrcodeDiv.innerHTML = '';
    
    // Show loading indicator
    qrcodeDiv.innerHTML = '<p style="text-align: center; padding: 20px; color: #666;">Generating QR Code...</p>';
    
    // Generate QR code with payment info
    const paymentData = `Amount: ₹${grandTotal.toFixed(2)}\nRestaurant Billing System\nDate: ${new Date().toLocaleString()}`;
    
    // Wait for library to load if needed
    setTimeout(() => {
        generateQRCode(qrcodeDiv, paymentData, grandTotal);
    }, 100);
    
    // Show modal
    modal.style.display = 'block';
}

// Separate function to generate QR code
function generateQRCode(container, data, amount) {
    container.innerHTML = '';
    
    // Check if QRCode library is available
    if (typeof QRCode === 'undefined') {
        console.warn('QRCode library not loaded. Using fallback display.');
        showQRFallback(container, amount);
        return;
    }
    
    // Try toDataURL first (more reliable)
    QRCode.toDataURL(data, {
        width: 250,
        margin: 2,
        color: {
            dark: '#000000',
            light: '#FFFFFF'
        },
        errorCorrectionLevel: 'M'
    }, function (error, url) {
        if (error) {
            console.error('QR Code toDataURL error:', error);
            // Try canvas method as fallback
            tryCanvasMethod(container, data, amount);
        } else {
            // Success - display QR code image
            const img = document.createElement('img');
            img.src = url;
            img.style.width = '250px';
            img.style.height = '250px';
            img.style.display = 'block';
            img.style.margin = '0 auto';
            img.alt = 'Payment QR Code';
            container.appendChild(img);
        }
    });
}

// Try canvas method
function tryCanvasMethod(container, data, amount) {
    try {
        const canvas = document.createElement('canvas');
        container.appendChild(canvas);
        
        QRCode.toCanvas(canvas, data, {
            width: 250,
            margin: 2,
            color: {
                dark: '#000000',
                light: '#FFFFFF'
            },
            errorCorrectionLevel: 'M'
        }, function (error) {
            if (error) {
                console.error('QR Code canvas error:', error);
                container.innerHTML = '';
                showQRFallback(container, amount);
            }
        });
    } catch (error) {
        console.error('Canvas method failed:', error);
        container.innerHTML = '';
        showQRFallback(container, amount);
    }
}

// Close QR modal
function closeQRModal() {
    const modal = document.getElementById('qr-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

// Print bill
function printBill() {
    const stored = localStorage.getItem('cart');
    if (!stored || JSON.parse(stored).length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const cart = JSON.parse(stored);
    const { subtotal, tax, grandTotal } = calculateBill();
    
    // Get menu items for names
    const menuItemsStored = localStorage.getItem('menuItems');
    const menuItems = menuItemsStored ? JSON.parse(menuItemsStored) : [];
    
    // Build print content
    const printBillDiv = document.getElementById('print-bill');
    const printDate = document.getElementById('print-date');
    const printItems = document.getElementById('print-items');
    const printSubtotal = document.getElementById('print-subtotal');
    const printTax = document.getElementById('print-tax');
    const printTotal = document.getElementById('print-total');
    
    if (!printBillDiv) return;
    
    // Set date
    if (printDate) {
        printDate.textContent = new Date().toLocaleString();
    }
    
    // Set items
    if (printItems) {
        printItems.innerHTML = '';
        cart.forEach(item => {
            const menuItem = menuItems.find(m => m.id === item.id);
            const itemName = menuItem ? menuItem.name : item.name;
            const itemSubtotal = item.price * item.quantity;
            
            const printItem = document.createElement('div');
            printItem.className = 'print-item';
            printItem.innerHTML = `
                <div>
                    <strong>${itemName}</strong> × ${item.quantity}
                </div>
                <div>₹${itemSubtotal.toFixed(2)}</div>
            `;
            printItems.appendChild(printItem);
        });
    }
    
    // Set totals
    if (printSubtotal) printSubtotal.textContent = `₹${subtotal.toFixed(2)}`;
    if (printTax) printTax.textContent = `₹${tax.toFixed(2)}`;
    if (printTotal) printTotal.textContent = `₹${grandTotal.toFixed(2)}`;
    
    // Save order to history
    saveOrder(cart, grandTotal);
    
    // Print
    printBillDiv.style.display = 'block';
    window.print();
    printBillDiv.style.display = 'none';
}

// Save order to history
function saveOrder(cart, total) {
    let orders = [];
    const stored = localStorage.getItem('orders');
    if (stored) {
        orders = JSON.parse(stored);
    }
    
    const order = {
        id: Date.now(),
        date: new Date().toISOString(),
        items: cart.map(item => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity
        })),
        total: total
    };
    
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));
}

// Set up event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Pay Now button
    const payNowBtn = document.getElementById('pay-now-btn');
    if (payNowBtn) {
        payNowBtn.addEventListener('click', displayQRCode);
    }
    
    // Print Bill button
    const printBillBtn = document.getElementById('print-bill-btn');
    if (printBillBtn) {
        printBillBtn.addEventListener('click', printBill);
    }
    
    // Close QR modal
    const closeQRBtn = document.getElementById('close-qr-btn');
    if (closeQRBtn) {
        closeQRBtn.addEventListener('click', closeQRModal);
    }
    
    const qrModal = document.getElementById('qr-modal');
    if (qrModal) {
        const closeBtn = qrModal.querySelector('.close');
        if (closeBtn) {
            closeBtn.addEventListener('click', closeQRModal);
        }
        
        // Close on outside click
        qrModal.addEventListener('click', (e) => {
            if (e.target === qrModal) {
                closeQRModal();
            }
        });
    }
});

