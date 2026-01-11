document.addEventListener('DOMContentLoaded', () => {
    const filters = ['aiFilter', 'certFilter', 'memeFilter'];

    // Load saved settings
    chrome.storage.sync.get(filters, (result) => {
        filters.forEach(filter => {
            // Default to true if not set
            document.getElementById(filter).checked = result[filter] !== false;
        });
    });

    // Save changes on click
    filters.forEach(filter => {
        document.getElementById(filter).addEventListener('change', (e) => {
            chrome.storage.sync.set({ [filter]: e.target.checked });
        });
    });
});
