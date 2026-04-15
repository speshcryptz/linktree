document.addEventListener('DOMContentLoaded', () => {
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    
    // State 
    let state = {
        videos: [],
        images: []
    };

    // Limits
    const MAX_VIDEOS = 5;
    const MAX_IMAGES = 5;

    // --- Drag and Drop Events ---
    dropZone.addEventListener('click', () => fileInput.click());

    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('dragover');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('dragover');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('dragover');
        handleFiles(e.dataTransfer.files);
    });

    fileInput.addEventListener('change', (e) => {
        handleFiles(e.target.files);
        fileInput.value = ''; // Reset
    });

    // --- Processing Logic ---
    function handleFiles(files) {
        let rejected = 0;

        for (let i = 0; i < files.length; i++) {
            const file = files[i];
            
            if (file.type.startsWith('video/')) {
                if (state.videos.length < MAX_VIDEOS) {
                    state.videos.push({
                        id: Date.now() + Math.random().toString(),
                        url: URL.createObjectURL(file)
                    });
                } else {
                    rejected++;
                }
            } else if (file.type.startsWith('image/')) {
                if (state.images.length < MAX_IMAGES) {
                    state.images.push({
                        id: Date.now() + Math.random().toString(),
                        url: URL.createObjectURL(file)
                    });
                } else {
                    rejected++;
                }
            }
        }

        if (rejected > 0) {
            alert(`Some files were skipped! You can only upload a maximum of ${MAX_IMAGES} images and ${MAX_VIDEOS} videos.`);
        }

        renderGalleries();
    }

    // --- Rendering UI ---
    window.removeMedia = function(type, id) {
        if (type === 'video') {
            state.videos = state.videos.filter(v => v.id !== id);
        } else {
            state.images = state.images.filter(i => i.id !== id);
        }
        renderGalleries();
    };

    function renderGalleries() {
        const videoGrid = document.getElementById('videoGrid');
        const imageGrid = document.getElementById('imageGrid');
        
        // Update counts
        document.getElementById('videoCount').innerText = `${state.videos.length} / ${MAX_VIDEOS}`;
        document.getElementById('imageCount').innerText = `${state.images.length} / ${MAX_IMAGES}`;

        // Render Videos
        if (state.videos.length === 0) {
            videoGrid.innerHTML = '<div class="empty-state" id="videoEmpty">No videos uploaded yet.</div>';
        } else {
            videoGrid.innerHTML = state.videos.map(video => `
                <div class="media-card">
                    <button class="remove-btn" onclick="removeMedia('video', '${video.id}')">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                    <video src="${video.url}" controls muted></video>
                </div>
            `).join('');
        }

        // Render Images
        if (state.images.length === 0) {
            imageGrid.innerHTML = '<div class="empty-state" id="imageEmpty">No images uploaded yet.</div>';
        } else {
            imageGrid.innerHTML = state.images.map(img => `
                <div class="media-card">
                    <button class="remove-btn" onclick="removeMedia('image', '${img.id}')">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                    <img src="${img.url}" alt="Recent Work">
                </div>
            `).join('');
        }
    }
});
