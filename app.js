document.addEventListener('DOMContentLoaded', () => {
    // Select all link cards
    const links = document.querySelectorAll('.link-card');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const platform = link.getAttribute('data-platform');
            if (platform) {
                recordClick(platform);
            }
        });
    });
});

/**
 * Records a click for a specific platform in LocalStorage
 * @param {string} platform - The name of the platform
 */
function recordClick(platform) {
    // Retrieve existing analytics data or initialize an empty object
    const storedData = localStorage.getItem('quicklink_analytics');
    let analyticsData = storedData ? JSON.parse(storedData) : {};

    // Increment click count for the platform
    if (analyticsData[platform]) {
        analyticsData[platform] += 1;
    } else {
        analyticsData[platform] = 1;
    }

    // Save back to LocalStorage
    localStorage.setItem('quicklink_analytics', JSON.stringify(analyticsData));
    
    // Optional: Log for testing purposes
    console.log(`Recorded click for ${platform}. Total: ${analyticsData[platform]}`);
}
