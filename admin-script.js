document.addEventListener('DOMContentLoaded', function() {
    initAdminDashboard();
    initSidebarToggle();
    initModals();
    initDataTables();
    initForms();
    initCharts();
});

function initAdminDashboard() {
    console.log('VROOMIFY Admin Dashboard initialized');
    updateDateTime();
    setInterval(updateDateTime, 60000);
    loadDashboardStats();
}

function updateDateTime() {
    const now = new Date();
    const dateTimeElement = document.getElementById('current-datetime');
    if (dateTimeElement) {
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        dateTimeElement.textContent = now.toLocaleDateString('en-US', options);
    }
}

function initSidebarToggle() {
    const sidebar = document.querySelector('.admin-sidebar');
    const toggleBtn = document.querySelector('.sidebar-toggle');
    
    if (toggleBtn) {
        toggleBtn.addEventListener('click', function() {
            sidebar.classList.toggle('collapsed');
            document.querySelector('.admin-main').classList.toggle('expanded');
        });
    }
    
    function checkScreenSize() {
        if (window.innerWidth < 768) {
            sidebar.classList.add('collapsed');
            document.querySelector('.admin-main').classList.add('expanded');
        } else {
            sidebar.classList.remove('collapsed');
            document.querySelector('.admin-main').classList.remove('expanded');
        }
    }
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
}

function initModals() {
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal-backdrop')) {
            closeAllModals();
        }
    });
    
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAllModals();
        }
    });
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function closeAllModals() {
    const modals = document.querySelectorAll('.modal-backdrop');
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
    document.body.style.overflow = 'auto';
}

function initDataTables() {
    const tables = document.querySelectorAll('.data-table');
    
    tables.forEach(table => {
        const searchInput = table.querySelector('.table-search');
        const tbody = table.querySelector('tbody');
        
        if (searchInput && tbody) {
            searchInput.addEventListener('input', function() {
                const searchTerm = this.value.toLowerCase();
                const rows = tbody.querySelectorAll('tr');
                
                rows.forEach(row => {
                    const text = row.textContent.toLowerCase();
                    row.style.display = text.includes(searchTerm) ? '' : 'none';
                });
            });
        }
    });
    
    const selectableRows = document.querySelectorAll('tbody tr[data-id]');
    selectableRows.forEach(row => {
        row.addEventListener('click', function(e) {
            if (!e.target.closest('button') && !e.target.closest('a')) {
                this.classList.toggle('selected');
            }
        });
    });
}

function initForms() {
    const forms = document.querySelectorAll('form[data-validate]');
    
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            if (!validateForm(this)) {
                e.preventDefault();
                showNotification('Please fill all required fields correctly', 'error');
            }
        });
    });
    
    const inputs = document.querySelectorAll('input[required], select[required], textarea[required]');
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
    });
}

function validateForm(form) {
    let isValid = true;
    const requiredFields = form.querySelectorAll('[required]');
    
    requiredFields.forEach(field => {
        if (!validateField(field)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    
    field.classList.remove('error');
    
    if (!value) {
        isValid = false;
        field.classList.add('error');
    }
    
    if (field.type === 'email' && value) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
            isValid = false;
            field.classList.add('error');
        }
    }
    
    if (field.type === 'tel' && value) {
        const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
        if (!phoneRegex.test(value.replace(/[\s\-\(\)]/g, ''))) {
            isValid = false;
            field.classList.add('error');
        }
    }
    
    return isValid;
}

function initCharts() {
    const revenueChart = document.getElementById('revenue-chart');
    const bookingsChart = document.getElementById('bookings-chart');
    
    if (revenueChart) {
        renderRevenueChart();
    }
    
    if (bookingsChart) {
        renderBookingsChart();
    }
}

function renderRevenueChart() {
    console.log('Rendering revenue chart...');
}

function renderBookingsChart() {
    console.log('Rendering bookings chart...');
}

function loadDashboardStats() {
    const stats = {
        totalCars: 24,
        activeBookings: 18,
        totalCustomers: 42,
        pendingApprovals: 3,
        monthlyRevenue: 125000,
        occupancyRate: 75
    };
    
    updateStatsDisplay(stats);
}

function updateStatsDisplay(stats) {
    for (const [key, value] of Object.entries(stats)) {
        const element = document.getElementById(`stat-${key}`);
        if (element) {
            animateCounter(element, value);
        }
    }
}

function animateCounter(element, targetValue) {
    let currentValue = 0;
    const duration = 2000;
    const increment = targetValue / (duration / 16);
    
    const timer = setInterval(() => {
        currentValue += increment;
        if (currentValue >= targetValue) {
            element.textContent = formatNumber(targetValue);
            clearInterval(timer);
        } else {
            element.textContent = formatNumber(Math.floor(currentValue));
        }
    }, 16);
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">&times;</button>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${getNotificationColor(type)};
        color: white;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 10px;
        max-width: 300px;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

function getNotificationIcon(type) {
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        success: '#2ecc71',
        error: '#e74c3c',
        warning: '#f39c12',
        info: '#3498db'
    };
    return colors[type] || '#3498db';
}

function exportTableToCSV(tableId, filename) {
    const table = document.getElementById(tableId);
    const rows = table.querySelectorAll('tr');
    const csv = [];
    
    for (const row of rows) {
        const rowData = [];
        const cols = row.querySelectorAll('th, td');
        
        for (const col of cols) {
            let text = col.textContent.trim();
            text = text.replace(/"/g, '""');
            rowData.push(`"${text}"`);
        }
        
        csv.push(rowData.join(','));
    }
    
    const csvString = csv.join('\n');
    const blob = new Blob([csvString], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    
    a.href = url;
    a.download = filename || 'table.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function confirmAction(message, callback) {
    const modal = document.createElement('div');
    modal.className = 'modal-backdrop';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0,0,0,0.5);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
    `;
    
    modal.innerHTML = `
        <div style="background: white; padding: 30px; border-radius: 10px; max-width: 400px; width: 90%;">
            <h3 style="margin-bottom: 15px;">Confirm Action</h3>
            <p style="margin-bottom: 25px;">${message}</p>
            <div style="display: flex; gap: 10px; justify-content: flex-end;">
                <button class="btn btn-secondary" onclick="this.closest('.modal-backdrop').remove()">Cancel</button>
                <button class="btn btn-danger" onclick="this.closest('.modal-backdrop').remove(); callback()">Confirm</button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    
    modal.querySelector('.btn-danger').onclick = function() {
        modal.remove();
        callback();
    };
}

function openAddCarModal() {
    openModal('addCarModal');
}

function closeAddCarModal() {
    closeModal('addCarModal');
}

function openEditCarModal(carId) {
    console.log('Editing car:', carId);
    openModal('editCarModal');
}

function openDeleteCarModal(carId) {
    confirmAction('Are you sure you want to delete this car? This action cannot be undone.', function() {
        console.log('Deleting car:', carId);
        showNotification('Car deleted successfully', 'success');
    });
}

function toggleCarStatus(carId, currentStatus) {
    const newStatus = currentStatus === 'available' ? 'maintenance' : 'available';
    console.log(`Changing car ${carId} status from ${currentStatus} to ${newStatus}`);
    showNotification(`Car status updated to ${newStatus}`, 'success');
}