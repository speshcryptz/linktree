document.addEventListener('DOMContentLoaded', () => {
    
    // Grab all copy buttons
    const copyButtons = document.querySelectorAll('.copy-btn');

    copyButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Get the address from the sibling element
            const addressBar = btn.parentElement;
            const addressString = addressBar.querySelector('.address-string').innerText;

            // Copy to clipboard
            navigator.clipboard.writeText(addressString).then(() => {
                // Visual feedback
                btn.classList.add('copied');
                
                // Swap icon momentarily to checkmark
                const originalHTML = btn.innerHTML;
                btn.innerHTML = `
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                    <span class="tooltip">Copied!</span>
                `;

                // Reset after 2 seconds
                setTimeout(() => {
                    btn.classList.remove('copied');
                    btn.innerHTML = originalHTML;
                }, 2000);

            }).catch(err => {
                console.error('Failed to copy text: ', err);
                alert("Failed to copy to clipboard.");
            });
        });
    });

    // Generate Dynamic QR Codes
    const cryptoItems = document.querySelectorAll('.crypto-item');
    cryptoItems.forEach(item => {
        const address = item.querySelector('.address-string').innerText.trim();
        const canvasBody = item.querySelector('.qr-canvas');
        
        new QRCode(canvasBody, {
            text: address,
            width: 120,
            height: 120,
            colorDark : "#000000",
            colorLight : "#ffffff",
            correctLevel : QRCode.CorrectLevel.H
        });
    });

});
