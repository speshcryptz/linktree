(function() {
    // Determine target theme (read from storage, default to 'frost')
    const savedTheme = localStorage.getItem('quicklink_theme') || 'frost';
    document.documentElement.setAttribute('data-theme', savedTheme);

    // Global Theme Details for Chart.js and UI logic
    window.ThemeMappings = {
        'frost': { primary: '#0066FF', light: '#4da6ff' },
        'obsidian': { primary: '#FFFFFF', light: '#525252' },
        'emerald': { primary: '#10B981', light: '#6EE7B7' },
        'amethyst': { primary: '#8B5CF6', light: '#6D28D9' },
        'rose': { primary: '#F43F5E', light: '#FDA4AF' }
    };
    
    window.AppTheme = window.ThemeMappings[savedTheme];

    // Handle changing the theme directly
    window.setAppTheme = function(themeId) {
        if (!window.ThemeMappings[themeId]) return;
        localStorage.setItem('quicklink_theme', themeId);
        document.documentElement.setAttribute('data-theme', themeId);
        window.AppTheme = window.ThemeMappings[themeId];
        
        // Broadcast custom event so active pages (like analytics charts) can refresh
        window.dispatchEvent(new Event('themeChanged'));
    };
})();
