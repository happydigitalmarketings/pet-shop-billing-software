// Sales reports and exports

let currentReportData = null;

// Generate monthly sales report
function generateMonthlyReport() {
    const monthInput = document.getElementById('report-month');
    if (!monthInput || !monthInput.value) {
        alert('Please select a month');
        return;
    }
    
    const selectedDate = new Date(monthInput.value + '-01');
    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth() + 1; // 1-12
    
    // Get orders from localStorage
    let orders = [];
    const stored = localStorage.getItem('orders');
    if (stored) {
        orders = JSON.parse(stored);
    }
    
    // Filter orders for selected month
    const monthOrders = orders.filter(order => {
        const orderDate = new Date(order.date);
        return orderDate.getFullYear() === year && orderDate.getMonth() + 1 === month;
    });
    
    // Calculate totals
    let totalRevenue = 0;
    const itemSales = {};
    
    monthOrders.forEach(order => {
        totalRevenue += order.total;
        
        order.items.forEach(item => {
            if (!itemSales[item.name]) {
                itemSales[item.name] = {
                    name: item.name,
                    quantity: 0,
                    revenue: 0
                };
            }
            itemSales[item.name].quantity += item.quantity;
            itemSales[item.name].revenue += item.price * item.quantity;
        });
    });
    
    // Store report data for export
    currentReportData = {
        month: month,
        year: year,
        monthName: selectedDate.toLocaleString('default', { month: 'long', year: 'numeric' }),
        totalRevenue: totalRevenue,
        totalOrders: monthOrders.length,
        itemSales: Object.values(itemSales)
    };
    
    // Display report
    displayReport(currentReportData);
    
    // Show export buttons
    const exportPdfBtn = document.getElementById('export-pdf-btn');
    const exportCsvBtn = document.getElementById('export-csv-btn');
    if (exportPdfBtn) exportPdfBtn.style.display = 'inline-block';
    if (exportCsvBtn) exportCsvBtn.style.display = 'inline-block';
}

// Display report
function displayReport(data) {
    const reportContent = document.getElementById('report-content');
    if (!reportContent) return;
    
    reportContent.innerHTML = `
        <div class="report-summary">
            <h3>Report for ${data.monthName}</h3>
            <div class="summary-row">
                <span><strong>Total Orders:</strong></span>
                <span><strong>${data.totalOrders}</strong></span>
            </div>
            <div class="summary-row">
                <span><strong>Total Revenue:</strong></span>
                <span><strong>₹${data.totalRevenue.toFixed(2)}</strong></span>
            </div>
        </div>
        <div class="report-items">
            <h3>Item-wise Sales</h3>
            ${data.itemSales.length > 0 ? `
                <div class="report-item-row" style="font-weight: bold; background: #f8f9fa;">
                    <span>Item Name</span>
                    <span>Quantity</span>
                    <span>Revenue</span>
                </div>
                ${data.itemSales.map(item => `
                    <div class="report-item-row">
                        <span>${item.name}</span>
                        <span>${item.quantity}</span>
                        <span>₹${item.revenue.toFixed(2)}</span>
                    </div>
                `).join('')}
            ` : '<p>No sales data for this month.</p>'}
        </div>
    `;
}

// Export to PDF
function exportToPDF() {
    if (!currentReportData) {
        alert('Please generate a report first');
        return;
    }
    
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    // Title
    doc.setFontSize(18);
    doc.text('Monthly Sales Report', 105, 20, { align: 'center' });
    
    // Month
    doc.setFontSize(14);
    doc.text(`Report for ${currentReportData.monthName}`, 105, 30, { align: 'center' });
    
    // Summary
    doc.setFontSize(12);
    let yPos = 50;
    doc.text(`Total Orders: ${currentReportData.totalOrders}`, 20, yPos);
    yPos += 10;
    doc.text(`Total Revenue: ₹${currentReportData.totalRevenue.toFixed(2)}`, 20, yPos);
    yPos += 20;
    
    // Item-wise sales
    doc.setFontSize(14);
    doc.text('Item-wise Sales', 20, yPos);
    yPos += 10;
    
    doc.setFontSize(10);
    doc.text('Item Name', 20, yPos);
    doc.text('Quantity', 100, yPos);
    doc.text('Revenue', 150, yPos);
    yPos += 5;
    doc.line(20, yPos, 190, yPos);
    yPos += 10;
    
    currentReportData.itemSales.forEach(item => {
        if (yPos > 270) {
            doc.addPage();
            yPos = 20;
        }
        doc.text(item.name, 20, yPos);
        doc.text(item.quantity.toString(), 100, yPos);
        doc.text(`₹${item.revenue.toFixed(2)}`, 150, yPos);
        yPos += 8;
    });
    
    // Save PDF
    doc.save(`Sales_Report_${currentReportData.monthName.replace(' ', '_')}.pdf`);
}

// Export to CSV
function exportToCSV() {
    if (!currentReportData) {
        alert('Please generate a report first');
        return;
    }
    
    // CSV header
    let csv = `Monthly Sales Report - ${currentReportData.monthName}\n\n`;
    csv += `Total Orders,${currentReportData.totalOrders}\n`;
    csv += `Total Revenue,₹${currentReportData.totalRevenue.toFixed(2)}\n\n`;
    csv += `Item Name,Quantity,Revenue\n`;
    
    // Item-wise data
    currentReportData.itemSales.forEach(item => {
        csv += `${item.name},${item.quantity},₹${item.revenue.toFixed(2)}\n`;
    });
    
    // Create blob and download
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `Sales_Report_${currentReportData.monthName.replace(' ', '_')}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

// Set up event listeners
document.addEventListener('DOMContentLoaded', () => {
    // Generate report button
    const generateReportBtn = document.getElementById('generate-report-btn');
    if (generateReportBtn) {
        generateReportBtn.addEventListener('click', generateMonthlyReport);
    }
    
    // Export PDF button
    const exportPdfBtn = document.getElementById('export-pdf-btn');
    if (exportPdfBtn) {
        exportPdfBtn.addEventListener('click', exportToPDF);
    }
    
    // Export CSV button
    const exportCsvBtn = document.getElementById('export-csv-btn');
    if (exportCsvBtn) {
        exportCsvBtn.addEventListener('click', exportToCSV);
    }
    
    // Set default month to current month
    const monthInput = document.getElementById('report-month');
    if (monthInput) {
        const now = new Date();
        const year = now.getFullYear();
        const month = String(now.getMonth() + 1).padStart(2, '0');
        monthInput.value = `${year}-${month}`;
    }
});

