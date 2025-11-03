# Restaurant Billing System

A simple, elegant restaurant billing website with menu management, cart functionality, billing with QR code payment, and monthly sales reporting.

## Features

- **Menu Display**: View all menu items with images and prices
- **Shopping Cart**: Add items to cart, manage quantities, view bill
- **Billing**: Calculate bill with tax, generate QR code for payment, print bills
- **Menu Management**: Add, edit, and delete menu items (CRUD operations)
- **Monthly Sales Report**: View sales data by month with item-wise breakdown
- **Export Reports**: Export sales reports to PDF and CSV

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla JS)
- **Storage**: Browser localStorage (no backend required)
- **Libraries**: 
  - QRCode.js (for QR code generation)
  - jsPDF (for PDF export)

## Default Menu Items

The system comes pre-loaded with the following items:
- Idly (₹25)
- Puttu (₹30)
- Poori (₹40)
- Coffee (₹20)
- Dosai (₹35)
- Vada (₹30)
- Pazhampori (₹25)

## How to Use

1. Open `index.html` in a web browser
2. **Menu Tab**: Browse menu items and click to add to cart
3. **Cart Tab**: View cart, adjust quantities, and proceed to payment
4. **Manage Menu Tab**: Add, edit, or delete menu items
5. **Sales Report Tab**: Generate monthly sales reports and export to PDF/CSV

## Usage Instructions

### Adding Items to Cart
- Navigate to the Menu section
- Click on any menu item to add it to the cart
- Items can be added multiple times

### Managing Cart
- Go to Cart section
- Increase/decrease quantities using +/- buttons
- Remove items using the Remove button
- Clear entire cart with Clear Cart button
- View bill with subtotal, tax (5%), and grand total

### Payment
- Click "Pay Now" to see QR code for payment
- Click "Print Bill" to print the bill
- After payment, the order is automatically saved to sales history

### Managing Menu
- Go to Manage Menu section
- Fill in the form to add new items
- Click Edit on existing items to modify them
- Click Delete to remove items from menu

### Sales Reports
- Go to Sales Report section
- Select a month using the date picker
- Click "Generate Report" to view sales data
- Export to PDF or CSV using respective buttons

## Data Storage

All data is stored in browser localStorage:
- `menuItems`: Array of menu items
- `cart`: Current shopping cart
- `orders`: Order history for sales reports

## Browser Compatibility

Works on all modern browsers that support:
- ES6 JavaScript
- localStorage API
- CSS Grid and Flexbox

## Notes

- All data is stored locally in the browser
- Clearing browser data will reset the application
- For production use, consider implementing a backend database

