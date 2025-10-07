// Main JavaScript for IIT Kharagpur Physics Department Website
document.addEventListener('DOMContentLoaded', function() {
    
    // Navigation Active State Management
    function setActiveNavigation() {
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        const navLinks = document.querySelectorAll('.nav a');
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === currentPage || 
                (currentPage === '' && href === 'index.html') ||
                (currentPage === 'index.html' && href === 'index.html')) {
                link.classList.add('active');
            }
        });
    }
    
    setActiveNavigation();
    
    // Simple modal function for popups
    function createModal(title, content) {
        const modal = document.createElement('div');
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(0,0,0,0.5); display: flex; align-items: center;
            justify-content: center; z-index: 1000;
        `;
        
        const modalContent = document.createElement('div');
        modalContent.style.cssText = `
            background: white; padding: 30px; border-radius: 8px;
            max-width: 500px; width: 90%; text-align: center;
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        `;
        
        modalContent.innerHTML = `
            <h3 style="color: #003366; margin-bottom: 20px;">${title}</h3>
            <div style="margin-bottom: 20px;">${content}</div>
            <button style="background: #003366; color: white; border: none; 
                          padding: 10px 20px; border-radius: 5px; cursor: pointer;">Close</button>
        `;
        
        modal.appendChild(modalContent);
        document.body.appendChild(modal);
        
        const closeModal = () => modal.remove();
        modalContent.querySelector('button').addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    // Faculty data for dynamic rendering
    const facultyData = [
        { name: 'Prof. Anil Kumar Sharma', title: 'Professor', area: 'Theoretical Physics, Quantum Mechanics', email: 'anil.sharma@iitkgp.ac.in', photo: 'https://via.placeholder.com/60x60/f0f0f0/666?text=AS', type: 'professors' },
        { name: 'Prof. Priya Mehta', title: 'Professor', area: 'Condensed Matter Physics, Materials Science', email: 'priya.mehta@iitkgp.ac.in', photo: 'https://via.placeholder.com/60x60/f0f0f0/666?text=PM', type: 'professors' },
        { name: 'Dr. Rajesh Gupta', title: 'Associate Professor', area: 'Optics & Photonics, Laser Physics', email: 'rajesh.gupta@iitkgp.ac.in', photo: 'https://via.placeholder.com/60x60/f0f0f0/666?text=RG', type: 'associate' },
        { name: 'Dr. Kavitha Reddy', title: 'Assistant Professor', area: 'Nuclear Physics, Particle Physics', email: 'kavitha.reddy@iitkgp.ac.in', photo: 'https://via.placeholder.com/60x60/f0f0f0/666?text=KR', type: 'assistant' },
        { name: 'Prof. Suresh Chandra', title: 'Professor', area: 'High Energy Physics, Cosmology', email: 'suresh.chandra@iitkgp.ac.in', photo: 'https://via.placeholder.com/60x60/f0f0f0/666?text=SC', type: 'professors' },
        { name: 'Dr. Neha Singh', title: 'Associate Professor', area: 'Biophysics, Medical Physics', email: 'neha.singh@iitkgp.ac.in', photo: 'https://via.placeholder.com/60x60/f0f0f0/666?text=NS', type: 'associate' }
    ];

    // Faculty list rendering
    function renderFacultyList(tab = 'all', filter = '') {
        const list = document.getElementById('faculty-list');
        if (!list) return;
        
        const filtered = facultyData.filter(f => 
            (tab === 'all' || f.type === tab) &&
            (!filter || f.area.toLowerCase().includes(filter.toLowerCase()))
        );
        
        list.innerHTML = filtered.map(f => `
            <div class="faculty-card">
                <img src="${f.photo}" alt="${f.name}" class="faculty-photo" />
                <div class="faculty-info">
                    <h4>${f.name}</h4>
                    <div class="faculty-title">${f.title}</div>
                    <div class="faculty-area">${f.area}</div>
                    <a href="mailto:${f.email}" class="faculty-email">${f.email}</a>
                </div>
            </div>
        `).join('');
    }

    // Initialize faculty page if exists
    if (document.getElementById('faculty-list')) {
        renderFacultyList();
        
        // Tab switching
        document.querySelectorAll('.faculty-tab').forEach(tab => {
            tab.addEventListener('click', function() {
                document.querySelectorAll('.faculty-tab').forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                renderFacultyList(this.dataset.tab);
            });
        });
        
        // Filter functionality
        const filterInput = document.querySelector('.faculty-filter');
        if (filterInput) {
            filterInput.addEventListener('input', function() {
                const activeTab = document.querySelector('.faculty-tab.active')?.dataset.tab || 'all';
                renderFacultyList(activeTab, this.value);
            });
        }
    }
    // Basic interactions
    document.addEventListener('click', function(e) {
        // Handle research items
        if (e.target.closest('.research-item')) {
            const item = e.target.closest('.research-item');
            const title = item.querySelector('strong')?.textContent || 'Research Details';
            const content = item.textContent.replace(title, '').trim();
            createModal(title, content);
        }
        
        // Handle download buttons
        if (e.target.classList.contains('academics-download')) {
            if (e.target.getAttribute('href') === '#') {
                e.preventDefault();
                createModal('Download Resources', 'Academic documents will be available soon.');
            }
        }
    });

    // Simple hover effects
    const style = document.createElement('style');
    style.textContent = `
        .faculty-card:hover, .research-item:hover, .academics-card:hover {
            transform: translateY(-3px);
            transition: all 0.3s ease;
        }
    `;
    document.head.appendChild(style);

});