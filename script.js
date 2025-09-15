function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    sidebar.classList.toggle('open');
}

function showSection(sectionName, element) {
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => section.classList.add('hidden'));
    
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => item.classList.remove('active'));
    
    document.getElementById(sectionName).classList.remove('hidden');
    
    if (element) {
        element.classList.add('active');
    }
    
    const titles = {
        'login': 'Authentication',
        'doctor': 'Doctor Dashboard', 
        'patient': 'Patient Portal',
        'input': 'Data Input & Processing',
        'analysis': 'AI Analysis & Recommendations'
    };
    document.getElementById('pageTitle').textContent = titles[sectionName] || 'Dashboard';
    
    if (window.innerWidth <= 768) {
        document.getElementById('sidebar').classList.remove('open');
    }
}

document.querySelectorAll('.role-option').forEach(option => {
    option.addEventListener('click', function() {
        const group = this.querySelector('input').name;
        document.querySelectorAll(`input[name="${group}"]`).forEach(input => {
            input.parentNode.classList.remove('selected');
        });
        this.classList.add('selected');
        this.querySelector('input[type="radio"]').checked = true;
    });
});

document.querySelectorAll('.patient-item').forEach(item => {
    item.addEventListener('click', function() {
        document.querySelectorAll('.patient-item').forEach(patient => {
            patient.style.background = '';
        });
        this.style.background = 'rgba(59, 130, 246, 0.15)';
    });
});

document.querySelector('.input-container').addEventListener('click', function() {
    const placeholder = this.querySelector('.input-placeholder');
    const textarea = this.querySelector('.input-area');
    
    if (placeholder.style.display !== 'none') {
        placeholder.style.display = 'none';
        textarea.style.display = 'block';
        textarea.focus();
    }
});

const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0% { opacity: 1; }
        50% { opacity: 0.6; }
        100% { opacity: 1; }
    }
`;
document.head.appendChild(style);

function openModal(event) {
    event.preventDefault();
    document.getElementById('registrationModal').style.display = 'flex';
}

function closeModal() {
    document.getElementById('registrationModal').style.display = 'none';
}

window.onclick = function(event) {
    const modal = document.getElementById('registrationModal');
    if (event.target == modal) {
        closeModal();
    }
}

document.addEventListener('click', function(e) {
    if (window.innerWidth <= 768) {
        const sidebar = document.getElementById('sidebar');
        const mobileToggle = document.querySelector('.mobile-toggle');
        
        if (!sidebar.contains(e.target) && !mobileToggle.contains(e.target)) {
            sidebar.classList.remove('open');
        }
    }
});