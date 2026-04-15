document.addEventListener('DOMContentLoaded', () => {

    // ============================================
    // 1. MODAL OVERLAY LOGIC
    // ============================================
    const btnLearnMore = document.getElementById('btnLearnMore');
    const btnTips = document.getElementById('btnTips');
    
    if(btnLearnMore && btnTips) {
        const modalLearnMore = document.getElementById('learnMoreModal');
        const modalTips = document.getElementById('tipsModal');

        btnLearnMore.addEventListener('click', () => modalLearnMore.style.display = 'flex');
        btnTips.addEventListener('click', () => modalTips.style.display = 'flex');

        document.getElementById('closeLearnMore').addEventListener('click', () => modalLearnMore.style.display = 'none');
        document.getElementById('closeTips').addEventListener('click', () => modalTips.style.display = 'none');
    }

    // ============================================
    //  DROPDOWN MENU LOGIC
    // ============================================
    const timeBtn = document.getElementById('timeFilterBtn');
    const timeMenu = document.getElementById('timeMenu');
    
    const metricBtn = document.getElementById('metricFilterBtn');
    const metricMenu = document.getElementById('metricMenu');

    if (timeBtn && metricBtn) {
        // Toggle menus
        timeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            timeMenu.classList.toggle('show');
            metricMenu.classList.remove('show');
        });

        metricBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            metricMenu.classList.toggle('show');
            timeMenu.classList.remove('show');
        });
    }

    // Global Close handler
    window.addEventListener('click', (e) => {
        // Close modals
        const modalLearnMore = document.getElementById('learnMoreModal');
        const modalTips = document.getElementById('tipsModal');
        if(modalLearnMore && e.target === modalLearnMore) modalLearnMore.style.display = 'none';
        if(modalTips && e.target === modalTips) modalTips.style.display = 'none';

        // Close dropdowns
        if (timeMenu && metricMenu) {
            if (!timeBtn.contains(e.target)) timeMenu.classList.remove('show');
            if (!metricBtn.contains(e.target)) metricMenu.classList.remove('show');
        }
    });


    // ============================================
    // 2. LIVE LOCALSTORAGE DATA PARSING
    // ============================================
    let localData = {};
    try {
        const stored = localStorage.getItem('quicklink_analytics');
        if (stored) localData = JSON.parse(stored);
    } catch(e) {}

    const platformLabels = Object.keys(localData);
    const platformData = Object.values(localData);
    
    const totalLocalClicks = platformData.reduce((acc, curr) => acc + curr, 0);

    // Sync the Hero Component Target precisely to the Click Count!
    const heroSum = document.querySelector('.hero-text');
    if (heroSum) {
        if (totalLocalClicks > 0) {
            heroSum.innerHTML = `You have captured <span style="color: var(--accent-blue); font-weight: 800;">${totalLocalClicks} dynamic clicks</span> completely locally!`;
        } else {
             heroSum.innerHTML = `You have not processed any live clicks across your links yet.`;
        }
    }

    const totalClicksEl = document.getElementById('total-clicks');
    if(totalClicksEl) {
        totalClicksEl.innerHTML = `${totalLocalClicks} <span class="trend" style="color:var(--accent-blue);">Live Total</span>`;
    }

    const chartLabels = platformLabels.length > 0 ? platformLabels.map(name => name.charAt(0).toUpperCase() + name.slice(1)) : ['No clicks yet!'];
    const chartValues = platformData.length > 0 ? platformData : [0];

    // Read the current active theme color safely
    const primaryColor = window.AppTheme ? window.AppTheme.primary : '#0066FF';
    const commonOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { display: false } },
            y: { grid: { borderDash: [4, 4], color: '#f0f0f0' }, beginAtZero: true }
        }
    };

    // ============================================
    // 3. CHART RENDERING ENGINE
    // ============================================
    const ctxActivity = document.getElementById('activityChart');
    if (ctxActivity) {
        window.activityChartInstance = new Chart(ctxActivity.getContext('2d'), {
            type: 'bar',
            data: {
                labels: chartLabels,
                datasets: [{
                    label: 'Link Clicks',
                    data: chartValues,
                    backgroundColor: primaryColor,
                    borderRadius: 4
                }]
            },
            options: commonOptions
        });
    }

    const ctxCommerce = document.getElementById('commerceChart');
    if (ctxCommerce) {
        new Chart(ctxCommerce.getContext('2d'), {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Sales',
                    data: [30, 31, 29, 22, 14, 23, 15, 32],
                    borderColor: primaryColor,
                    pointBorderColor: primaryColor,
                    borderWidth: 2,
                    pointBackgroundColor: '#FFF',
                    fill: false,
                    tension: 0.4
                }]
            },
            options: commonOptions
        });
    }

    // ============================================
    // 4. DROPDOWN MOCK FILTERING LOGIC
    // ============================================

    // Time Menu Filter
    const timeOptions = document.querySelectorAll('#timeMenu li');
    timeOptions.forEach(opt => {
        opt.addEventListener('click', () => {
            const timeText = opt.innerText;
            document.getElementById('timeFilterText').innerText = timeText;
            
            // Since data isn't currently timestamped, we provide a mathematical UI mock
            if (window.activityChartInstance) {
                // Creates a slight artificial scaling up/down to simulate timeframe filtering visually!
                const multiplier = Math.random() * (1.5 - 0.5) + 0.5;
                window.activityChartInstance.data.datasets[0].data = chartValues.map(v => Math.round(v * multiplier));
                window.activityChartInstance.update();
            }
        });
    });

    // Metric Menu Filter
    const metricOptions = document.querySelectorAll('#metricMenu li');
    metricOptions.forEach(opt => {
         opt.addEventListener('click', () => {
             const mText = opt.innerText; // "Clicks" or "Views"
             if (window.activityChartInstance) {
                 window.activityChartInstance.data.datasets[0].label = `Link ${mText}`;
                 
                 // If viewing 'Views', multiply raw clicks by ~3 to artificially simulate more views natively!
                 const viewMultiplier = mText === "Views" ? 3 : 1;
                 window.activityChartInstance.data.datasets[0].data = chartValues.map(v => v * viewMultiplier);
                 window.activityChartInstance.update();
             }
         });
    });

});
