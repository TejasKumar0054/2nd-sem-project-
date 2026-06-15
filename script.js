// Global variables
let roadsData = [];
let chartInstances = {};

// Constants
const STATUS_THRESHOLDS = {
    CRITICAL: { min: 7.5, label: "🔴 CRITICAL", class: "status-critical" },
    HIGH: { min: 5.5, max: 7.49, label: "🟠 HIGH", class: "status-high" },
    MEDIUM: { min: 3.5, max: 5.49, label: "🟡 MEDIUM", class: "status-medium" },
    LOW: { min: 0, max: 3.49, label: "🟢 LOW", class: "status-low" }
};

const RATING_RANGE = { min: 0, max: 10 };
const COLORS = [
    '#667eea', '#764ba2', '#f093fb', '#4facfe',
    '#43e97b', '#fa709a', '#fee140', '#30cfd0',
    '#a8edea', '#fed6e3', '#ffeaa7', '#74b9ff'
];

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    loadFromLocalStorage();
    
    if (roadsData.length === 0) {
        addRoadInput(0);
    } else {
        displayRoadsFromStorage();
    }
});

/**
 * Add a new road input card to the form
 */
function addRoadInput(roadIndex = null) {
    const container = document.getElementById('roadInputContainer');
    
    // Determine road ID
    let roadId;
    if (roadIndex !== null) {
        roadId = roadIndex;
    } else {
        // Count existing cards
        roadId = container.querySelectorAll('.road-input-card').length;
    }
    
    // Get data if it exists
    const roadData = roadsData[roadId] || {};
    
    const roadCard = document.createElement('div');
    roadCard.className = 'road-input-card';
    roadCard.id = `road-card-${roadId}`;
    roadCard.innerHTML = `
        <h3>Road ${roadId + 1}</h3>
        <button class="remove-road-btn" onclick="removeRoad(${roadId})">×</button>
        
        <div class="form-group">
            <label for="roadName-${roadId}">Road Name *</label>
            <input 
                type="text" 
                id="roadName-${roadId}" 
                placeholder="e.g., MG Road, NH-44"
                value="${roadData.name || ''}"
            >
        </div>
        
        <div class="form-group">
            <label for="traffic-${roadId}">Traffic Rating (0-10) *</label>
            <input 
                type="number" 
                id="traffic-${roadId}" 
                min="0" 
                max="10" 
                step="0.1"
                placeholder="0-10"
                value="${roadData.traffic || ''}"
            >
        </div>
        
        <div class="form-group">
            <label for="damage-${roadId}">Damage Rating (0-10) *</label>
            <input 
                type="number" 
                id="damage-${roadId}" 
                min="0" 
                max="10" 
                step="0.1"
                placeholder="0-10"
                value="${roadData.damage || ''}"
            >
        </div>
        
        <div class="form-group">
            <label for="population-${roadId}">Population Rating (0-10) *</label>
            <input 
                type="number" 
                id="population-${roadId}" 
                min="0" 
                max="10" 
                step="0.1"
                placeholder="0-10"
                value="${roadData.population || ''}"
            >
        </div>
        
        <div class="error-message" id="error-${roadId}"></div>
    `;
    
    container.appendChild(roadCard);
}

/**
 * Remove a road input card
 */
function removeRoad(roadId) {
    const card = document.getElementById(`road-card-${roadId}`);
    if (card) {
        card.remove();
    }
}

/**
 * Validate a single road input
 */
function validateRoad(roadId) {
    const name = document.getElementById(`roadName-${roadId}`)?.value.trim();
    const traffic = parseFloat(document.getElementById(`traffic-${roadId}`)?.value);
    const damage = parseFloat(document.getElementById(`damage-${roadId}`)?.value);
    const population = parseFloat(document.getElementById(`population-${roadId}`)?.value);
    const errorDiv = document.getElementById(`error-${roadId}`);
    
    errorDiv.classList.remove('show');
    errorDiv.textContent = '';
    
    // Validation checks
    if (!name) {
        showError(roadId, "⚠️ Please enter a road name");
        return null;
    }
    
    if (isNaN(traffic) || traffic < RATING_RANGE.min || traffic > RATING_RANGE.max) {
        showError(roadId, `⚠️ Traffic rating must be between ${RATING_RANGE.min}-${RATING_RANGE.max}`);
        return null;
    }
    
    if (isNaN(damage) || damage < RATING_RANGE.min || damage > RATING_RANGE.max) {
        showError(roadId, `⚠️ Damage rating must be between ${RATING_RANGE.min}-${RATING_RANGE.max}`);
        return null;
    }
    
    if (isNaN(population) || population < RATING_RANGE.min || population > RATING_RANGE.max) {
        showError(roadId, `⚠️ Population rating must be between ${RATING_RANGE.min}-${RATING_RANGE.max}`);
        return null;
    }
    
    return { name, traffic, damage, population };
}

/**
 * Display error message
 */
function showError(roadId, message) {
    const errorDiv = document.getElementById(`error-${roadId}`);
    if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.classList.add('show');
    }
}

/**
 * Calculate priority score
 */
function calculatePriorityScore(traffic, damage, population) {
    return (traffic * 0.5) + (damage * 0.3) + (population * 0.2);
}

/**
 * Get status based on priority score
 */
function getStatus(priorityScore) {
    if (priorityScore >= STATUS_THRESHOLDS.CRITICAL.min) {
        return STATUS_THRESHOLDS.CRITICAL;
    } else if (priorityScore >= STATUS_THRESHOLDS.HIGH.min) {
        return STATUS_THRESHOLDS.HIGH;
    } else if (priorityScore >= STATUS_THRESHOLDS.MEDIUM.min) {
        return STATUS_THRESHOLDS.MEDIUM;
    }
    return STATUS_THRESHOLDS.LOW;
}

/**
 * Main calculation function
 */
function calculatePriority() {
    roadsData = [];
    let roadCount = document.querySelectorAll('.road-input-card').length;
    
    if (roadCount === 0) {
        alert('Please add at least one road');
        return;
    }
    
    // Collect and validate all roads
    for (let i = 0; i < roadCount; i++) {
        const roadData = validateRoad(i);
        if (roadData) {
            const priorityScore = calculatePriorityScore(
                roadData.traffic,
                roadData.damage,
                roadData.population
            );
            const status = getStatus(priorityScore);
            
            roadsData.push({
                name: roadData.name,
                traffic: roadData.traffic,
                damage: roadData.damage,
                population: roadData.population,
                priorityScore: parseFloat(priorityScore.toFixed(2)),
                status: status
            });
        }
    }
    
    if (roadsData.length === 0) {
        alert('Please fix the errors above');
        return;
    }
    
    // Sort by priority score (highest first)
    roadsData.sort((a, b) => b.priorityScore - a.priorityScore);
    
    // Save to localStorage
    saveToLocalStorage();
    
    // Display results
    displayResults();
}

/**
 * Display results table and charts
 */
function displayResults() {
    // Show results section
    const resultsSection = document.getElementById('resultsSection');
    resultsSection.style.display = 'block';
    
    setTimeout(() => {
        resultsSection.scrollIntoView({ behavior: 'smooth' });
    }, 100);
    
    // Populate table
    const tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = '';
    
    roadsData.forEach((road, index) => {
        const row = document.createElement('tr');
        const rankBadge = getRankBadge(index + 1);
        const statusClass = getStatusClass(road.status.class);
        
        row.innerHTML = `
            <td class="${rankBadge}">${getRankLabel(index + 1)}</td>
            <td><strong>${road.name}</strong></td>
            <td><span class="${statusClass}">${road.status.label}</span></td>
            <td><strong>${road.priorityScore.toFixed(2)}</strong></td>
            <td>${road.traffic.toFixed(2)}</td>
            <td>${road.damage.toFixed(2)}</td>
            <td>${road.population.toFixed(2)}</td>
        `;
        tableBody.appendChild(row);
    });
    
    // Generate charts
    generateCharts();
}

/**
 * Get rank label
 */
function getRankLabel(rank) {
    const labels = ['🥇 1st', '🥈 2nd', '🥉 3rd'];
    return labels[rank - 1] || `${rank}th`;
}

/**
 * Get rank badge class
 */
function getRankBadge(rank) {
    const classes = ['rank-1', 'rank-2', 'rank-3'];
    return classes[rank - 1] || '';
}

/**
 * Get status class for styling
 */
function getStatusClass(statusClass) {
    return statusClass;
}

/**
 * Generate all charts
 */
function generateCharts() {
    const roadNames = roadsData.map(road => road.name);
    
    // Chart 1: Traffic Rating
    generateChart('trafficChart', 'Traffic Rating Distribution', 
        roadNames, roadsData.map(r => r.traffic));
    
    // Chart 2: Damage Rating
    generateChart('damageChart', 'Damage Rating Distribution', 
        roadNames, roadsData.map(r => r.damage));
    
    // Chart 3: Population Rating
    generateChart('populationChart', 'Population Rating Distribution', 
        roadNames, roadsData.map(r => r.population));
    
    // Chart 4: Priority Score
    generateChart('priorityChart', 'Priority Score Distribution', 
        roadNames, roadsData.map(r => r.priorityScore));
}

/**
 * Create/Update a chart
 */
function generateChart(canvasId, label, labels, data) {
    const canvasElement = document.getElementById(canvasId);
    
    if (!canvasElement) {
        console.error('Canvas element not found:', canvasId);
        return;
    }
    
    const ctx = canvasElement.getContext('2d');
    
    // Destroy existing chart if it exists
    if (chartInstances[canvasId]) {
        chartInstances[canvasId].destroy();
    }
    
    const chartColors = COLORS.slice(0, labels.length);
    
    try {
        chartInstances[canvasId] = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    label: label,
                    data: data,
                    backgroundColor: chartColors,
                    borderColor: '#fff',
                    borderWidth: 3,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            padding: 15,
                            font: { size: 12, weight: 'bold' },
                            generateLabels: function(chart) {
                                const data = chart.data;
                                return data.labels.map((label, i) => ({
                                    text: `${label}: ${data.datasets[0].data[i].toFixed(2)}`,
                                    fillStyle: data.datasets[0].backgroundColor[i],
                                    hidden: false,
                                    index: i
                                }));
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed.toFixed(2);
                            }
                        }
                    }
                }
            }
        });
    } catch(e) {
        console.error('Error creating chart:', canvasId, e);
    }
}

/**
 * Reset the entire form
 */
function resetForm() {
    if (confirm('Are you sure you want to reset all data? This action cannot be undone.')) {
        roadsData = [];
        localStorage.removeItem('roadsData');
        document.getElementById('roadInputContainer').innerHTML = '';
        document.getElementById('resultsSection').style.display = 'none';
        
        // Destroy all charts
        Object.values(chartInstances).forEach(chart => {
            if (chart) chart.destroy();
        });
        chartInstances = {};
        
        // Add initial road input
        addRoadInput(0);
    }
}

/**
 * Save roads data to localStorage
 */
function saveToLocalStorage() {
    localStorage.setItem('roadsData', JSON.stringify(roadsData));
}

/**
 * Load roads data from localStorage
 */
function loadFromLocalStorage() {
    const saved = localStorage.getItem('roadsData');
    if (saved) {
        try {
            roadsData = JSON.parse(saved);
        } catch(e) {
            roadsData = [];
            console.error('Error loading localStorage:', e);
        }
    }
}

/**
 * Display roads from localStorage if they exist
 */
function displayRoadsFromStorage() {
    const container = document.getElementById('roadInputContainer');
    container.innerHTML = '';
    
    if (roadsData && roadsData.length > 0) {
        roadsData.forEach((road, index) => {
            addRoadInput(index);
        });
    } else {
        addRoadInput(0);
    }
}
