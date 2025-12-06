// Generate dummy donation data
function generateDummyData() {
    const donors = [
        { name: 'Sarah Mitchell', email: 'sarah.m@email.com' },
        { name: 'James Wilson', email: 'jwilson@email.com' },
        { name: 'Emily Chen', email: 'echen@email.com' },
        { name: 'Michael Brown', email: 'mbrown@email.com' },
        { name: 'Lisa Rodriguez', email: 'lrodriguez@email.com' },
        { name: 'David Thompson', email: 'dthompson@email.com' },
        { name: 'Jessica Martinez', email: 'jmartinez@email.com' },
        { name: 'Robert Taylor', email: 'rtaylor@email.com' },
        { name: 'Amanda Anderson', email: 'aanderson@email.com' },
        { name: 'Christopher Lee', email: 'clee@email.com' },
        { name: 'Michelle Harris', email: 'mharris@email.com' },
        { name: 'Daniel White', email: 'dwhite@email.com' },
        { name: 'Ashley Johnson', email: 'ajohnson@email.com' },
        { name: 'Matthew Davis', email: 'mdavis@email.com' },
        { name: 'Nicole Garcia', email: 'ngarcia@email.com' },
        { name: 'Anthony Moore', email: 'amoore@email.com' },
        { name: 'Stephanie Clark', email: 'sclark@email.com' },
        { name: 'Kevin Lewis', email: 'klewis@email.com' },
        { name: 'Rachel Walker', email: 'rwalker@email.com' },
        { name: 'Brian Hall', email: 'bhall@email.com' }
    ];

    const campaigns = [
        'Winter Relief',
        'Education Fund',
        'Community Garden',
        'Healthcare Initiative',
        'Emergency Relief',
        'Youth Program',
        'Food Bank',
        'Housing Support'
    ];
    
    const donations = [];
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - 6); // Last 6 months

    // Generate donations for the last 6 months
    for (let i = 0; i < 100; i++) {
        const randomDate = new Date(
            startDate.getTime() + Math.random() * (Date.now() - startDate.getTime())
        );
        
        const donor = donors[Math.floor(Math.random() * donors.length)];
        
        donations.push({
            date: randomDate,
            donorName: donor.name,
            donorEmail: donor.email,
            amount: Math.floor(Math.random() * 5000) + 50, // $50 to $5050
            campaign: campaigns[Math.floor(Math.random() * campaigns.length)]
        });
    }

    // Sort by date
    donations.sort((a, b) => a.date - b.date);
    
    return donations;
}

// Calculate statistics
function calculateStats(donations) {
    const totalDonations = donations.reduce((sum, donation) => sum + donation.amount, 0);
    const uniqueDonors = new Set(donations.map(d => d.donorName)).size;
    const averageDonation = totalDonations / donations.length;

    // Calculate month-over-month changes
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const lastMonthYear = currentMonth === 0 ? currentYear - 1 : currentYear;

    const currentMonthDonations = donations.filter(d => {
        const dDate = new Date(d.date);
        return dDate.getMonth() === currentMonth && dDate.getFullYear() === currentYear;
    });

    const lastMonthDonations = donations.filter(d => {
        const dDate = new Date(d.date);
        return dDate.getMonth() === lastMonth && dDate.getFullYear() === lastMonthYear;
    });

    const currentMonthTotal = currentMonthDonations.reduce((sum, d) => sum + d.amount, 0);
    const lastMonthTotal = lastMonthDonations.reduce((sum, d) => sum + d.amount, 0);
    const totalChange = lastMonthTotal > 0 
        ? ((currentMonthTotal - lastMonthTotal) / lastMonthTotal * 100).toFixed(1)
        : 0;

    const currentMonthDonors = new Set(currentMonthDonations.map(d => d.donorName)).size;
    const lastMonthDonors = new Set(lastMonthDonations.map(d => d.donorName)).size;
    const donorsChange = lastMonthDonors > 0
        ? ((currentMonthDonors - lastMonthDonors) / lastMonthDonors * 100).toFixed(1)
        : 0;

    return {
        totalDonations,
        numberOfDonors: uniqueDonors,
        averageDonation,
        totalChange: parseFloat(totalChange),
        donorsChange: parseFloat(donorsChange)
    };
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

// Format date
function formatDate(date) {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    }).format(date);
}

// Update statistics display
function updateStats(stats) {
    document.getElementById('totalDonations').textContent = formatCurrency(stats.totalDonations);
    document.getElementById('numberOfDonors').textContent = stats.numberOfDonors.toLocaleString();
    document.getElementById('averageDonation').textContent = formatCurrency(stats.averageDonation);
    
    // Update change indicators
    const totalChangeEl = document.getElementById('totalChange');
    const donorsChangeEl = document.getElementById('donorsChange');
    
    if (stats.totalChange >= 0) {
        totalChangeEl.textContent = `↑ ${stats.totalChange}% vs last month`;
        totalChangeEl.className = 'stat-change positive';
    } else {
        totalChangeEl.textContent = `↓ ${Math.abs(stats.totalChange)}% vs last month`;
        totalChangeEl.className = 'stat-change negative';
    }
    
    if (stats.donorsChange >= 0) {
        donorsChangeEl.textContent = `↑ ${stats.donorsChange}% vs last month`;
        donorsChangeEl.className = 'stat-change positive';
    } else {
        donorsChangeEl.textContent = `↓ ${Math.abs(stats.donorsChange)}% vs last month`;
        donorsChangeEl.className = 'stat-change negative';
    }
}

// Create donation trends chart
function createChart(donations) {
    // Group donations by month
    const monthlyData = {};
    
    donations.forEach(donation => {
        const monthKey = donation.date.toISOString().substring(0, 7); // YYYY-MM
        if (!monthlyData[monthKey]) {
            monthlyData[monthKey] = 0;
        }
        monthlyData[monthKey] += donation.amount;
    });

    // Sort months and get last 6 months
    const sortedMonths = Object.keys(monthlyData).sort().slice(-6);
    const labels = sortedMonths.map(month => {
        const date = new Date(month + '-01');
        return date.toLocaleDateString('en-US', { month: 'short' });
    });
    const data = sortedMonths.map(month => monthlyData[month]);

    const ctx = document.getElementById('donationChart').getContext('2d');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Total Donations',
                data: data,
                borderColor: '#22c55e',
                backgroundColor: 'rgba(34, 197, 94, 0.1)',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 6,
                pointHoverRadius: 8,
                pointBackgroundColor: '#22c55e',
                pointBorderColor: '#fff',
                pointBorderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: 12,
                    titleFont: {
                        size: 14,
                        weight: 'bold'
                    },
                    bodyFont: {
                        size: 13
                    },
                    callbacks: {
                        label: function(context) {
                            return 'Total: ' + formatCurrency(context.parsed.y);
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            if (value >= 1000) {
                                return '$' + (value / 1000).toFixed(1) + 'k';
                            }
                            return formatCurrency(value);
                        },
                        font: {
                            size: 11
                        },
                        color: '#6b7280'
                    },
                    grid: {
                        color: '#f3f4f6',
                        drawBorder: false
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 11
                        },
                        color: '#6b7280'
                    }
                }
            }
        }
    });
}

// Populate donations table
function populateTable(donations) {
    const tbody = document.getElementById('donationsTableBody');
    tbody.innerHTML = '';

    // Show last 20 donations (most recent)
    const recentDonations = donations.slice(-20).reverse();

    recentDonations.forEach(donation => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>
                <div class="donor-info">
                    <span class="donor-name">${donation.donorName}</span>
                    <span class="donor-email">${donation.donorEmail}</span>
                </div>
            </td>
            <td class="campaign">${donation.campaign}</td>
            <td class="amount">${formatCurrency(donation.amount)}</td>
            <td class="date">${formatDate(donation.date)}</td>
        `;
        tbody.appendChild(row);
    });
}

// Initialize dashboard
function initDashboard() {
    const donations = generateDummyData();
    const stats = calculateStats(donations);
    
    updateStats(stats);
    createChart(donations);
    populateTable(donations);
}

// Load dashboard when page loads
document.addEventListener('DOMContentLoaded', initDashboard);
