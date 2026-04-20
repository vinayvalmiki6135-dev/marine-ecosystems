// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    // Plastic Production Chart
    const plasticCtx = document.getElementById('plasticChart');
    if (plasticCtx) {
        new Chart(plasticCtx, {
            type: 'line',
            data: {
                labels: ['1950', '1970', '1990', '2000', '2010', '2020', '2025'],
                datasets: [{
                    label: 'Plastic Production (Million Tons)',
                    data: [1.5, 25, 100, 150, 250, 350, 450],
                    borderColor: '#0066B4',
                    backgroundColor: 'rgba(0, 102, 180, 0.1)',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'Plastic Waste in Oceans (Million Tons)',
                    data: [0, 0.5, 5, 20, 50, 100, 150],
                    borderColor: '#FF6B35',
                    backgroundColor: 'rgba(255, 107, 53, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Million Tons'
                        }
                    }
                }
            }
        });
    }
    
    // Pollution Source Chart (Pie)
    const sourceCtx = document.getElementById('sourceChart');
    if (sourceCtx) {
        new Chart(sourceCtx, {
            type: 'pie',
            data: {
                labels: ['Land-based Runoff', 'Plastic Waste', 'Shipping/Offshore', 'Agricultural', 'Industrial', 'Other'],
                datasets: [{
                    data: [44, 35, 12, 5, 3, 1],
                    backgroundColor: [
                        '#0066B4',
                        '#00A8A8',
                        '#FF6B35',
                        '#28a745',
                        '#ffc107',
                        '#6c757d'
                    ]
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        position: 'right'
                    }
                }
            }
        });
    }
    
    // Plastic Types Chart (Bar)
    const typesCtx = document.getElementById('plasticTypesChart');
    if (typesCtx) {
        new Chart(typesCtx, {
            type: 'bar',
            data: {
                labels: ['Cigarette Butts', 'Food Wrappers', 'Bottles', 'Straws', 'Cups/Plates', 'Bags'],
                datasets: [{
                    label: 'Percentage of Total Ocean Plastic',
                    data: [32, 28, 15, 12, 8, 5],
                    backgroundColor: '#0066B4',
                    borderRadius: 5
                }]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Percentage (%)'
                        }
                    }
                }
            }
        });
    }
    
    // Regional Impact Chart
    const regionalCtx = document.getElementById('regionalChart');
    if (regionalCtx) {
        new Chart(regionalCtx, {
            type: 'bar',
            data: {
                labels: ['Asia', 'North America', 'Europe', 'Africa', 'South America', 'Australia'],
                datasets: [
                    {
                        label: 'Plastic Input (Million Tons/year)',
                        data: [12, 4.5, 2.8, 3.2, 2.1, 0.8],
                        backgroundColor: '#0066B4'
                    },
                    {
                        label: 'Recycling Rate (%)',
                        data: [12, 25, 35, 8, 15, 42],
                        backgroundColor: '#00A8A8'
                    }
                ]
            },
            options: {
                responsive: true,
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Million Tons / Percentage'
                        }
                    }
                }
            }
        });
    }
    
    // Animate statistics numbers
    const animateStatValue = (element, target) => {
        let current = 0;
        const increment = target / 50;
        const updateValue = () => {
            current += increment;
            if (current < target) {
                element.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateValue);
            } else {
                element.textContent = target.toLocaleString();
            }
        };
        updateValue();
    };
    
    // Trigger stat animations when in view
    const statElements = [
        { id: 'plasticOceans', target: 150 },
        { id: 'annualPlastic', target: 11 },
        { id: 'recycledPlastic', target: 9 },
        { id: 'affectedSpecies', target: 700 }
    ];
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                const stat = statElements.find(s => s.id === id);
                if (stat && !entry.target.hasAttribute('data-animated')) {
                    entry.target.setAttribute('data-animated', 'true');
                    animateStatValue(entry.target, stat.target);
                }
            }
        });
    }, { threshold: 0.5 });
    
    statElements.forEach(stat => {
        const element = document.getElementById(stat.id);
        if (element) {
            observer.observe(element);
        }
    });
    
    // Progress circles animation
    const progressCircles = document.querySelectorAll('.progress-circle');
    progressCircles.forEach(circle => {
        const value = parseInt(circle.getAttribute('data-value'));
        const textSpan = circle.querySelector('.progress-text');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    let currentValue = 0;
                    const increment = value / 50;
                    const interval = setInterval(() => {
                        currentValue += increment;
                        if (currentValue >= value) {
                            currentValue = value;
                            clearInterval(interval);
                        }
                        textSpan.textContent = Math.floor(currentValue) + '%';
                        circle.style.background = `conic-gradient(var(--primary) ${currentValue * 3.6}deg, var(--light) ${currentValue * 3.6}deg)`;
                    }, 20);
                    observer.unobserve(circle);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(circle);
    });
});