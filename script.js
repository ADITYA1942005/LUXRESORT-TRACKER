document.addEventListener('DOMContentLoaded', () => {
    
    // Core Frame Element Selectors 
    const menuBtn = document.getElementById('menu-toggle');
    const dropdownMenu = document.getElementById('dropdown-menu');
    const profileBtn = document.querySelector('.user-profile-icon');
    const bookButtons = document.querySelectorAll('.book-btn');
    const toast = document.getElementById('toast-notification');
    const header = document.getElementById('main-header');

    // Profile Account Modal Nodes 
    const profileModal = document.getElementById('profile-modal');
    const modalClose = document.getElementById('modal-close');
    const loginForm = document.getElementById('login-system-form');
    const loginStateBlock = document.getElementById('modal-login-state');
    const dashboardStateBlock = document.getElementById('modal-dashboard-state');
    const userDisplayName = document.getElementById('user-display-name');
    const userDisplayEmail = document.getElementById('user-display-email');
    const accommodationView = document.getElementById('accommodation-active-view');
    const logoutBtn = document.getElementById('logout-btn');

    // State Variables Data Pipelines
    let userData = null;
    let activeBookedHotel = null;

    // Toast Alert Notification Box System
    function showNotification(message) {
        if (toast) {
            toast.textContent = message;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }
    }

    // 1. HAMBURGER NAVIGATION DROPDOWN CONTROLLER
    if (menuBtn && dropdownMenu) {
        menuBtn.addEventListener('click', (e) => {
            e.stopPropagation(); 
            dropdownMenu.classList.toggle('active');
        });
    }

    // Close options list dropdown instantly if click register outdoors anywhere
    document.addEventListener('click', (e) => {
        if (dropdownMenu && dropdownMenu.classList.contains('active')) {
            if (!dropdownMenu.contains(e.target) && !menuBtn.contains(e.target)) {
                dropdownMenu.classList.remove('active');
            }
        }
    });

    // Auto-Collapse hamburger list drawer container instantly when an inner nav option gets fired
    if (dropdownMenu) {
        const dropdownLinks = dropdownMenu.querySelectorAll('a');
        dropdownLinks.forEach(link => {
            link.addEventListener('click', () => {
                dropdownMenu.classList.remove('active');
            });
        });
    }

    // 2. CENTRAL PROFILE SYSTEM MODAL ENGINE OVERLAYS
    if (profileBtn && profileModal) {
        profileBtn.addEventListener('click', () => {
            profileModal.classList.add('open');
            if (dropdownMenu) dropdownMenu.classList.remove('active'); // Layer safe management
        });
    }

    if (modalClose && profileModal) {
        modalClose.addEventListener('click', () => {
            profileModal.classList.remove('open');
        });
    }

    if (profileModal) {
        profileModal.addEventListener('click', (e) => {
            if (e.target === profileModal) {
                profileModal.classList.remove('open');
            }
        });
    }

    // 3. SECURE CUSTOMER AUTHENTICATION LOGIN PROCESS FLOW
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameField = document.getElementById('cust-name').value;
            const emailField = document.getElementById('cust-email').value;

            userData = { name: nameField, email: emailField };

            // Update DOM fields inside the dashboard view wrapper dynamically
            userDisplayName.textContent = userData.name;
            userDisplayEmail.textContent = userData.email;

            // Shift authentication blocks rendering views smoothly
            loginStateBlock.classList.add('hidden');
            dashboardStateBlock.classList.remove('hidden');

            showNotification(`🔒 Session Built: Authenticated Client status assigned to ${userData.name}`);
        });
    }

    // 4. TERMINATE ACTIVE USER STATE OVERLAY ROUTINE (LOGOUT)
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
            userData = null;
            loginForm.reset();

            dashboardStateBlock.classList.add('hidden');
            loginStateBlock.classList.remove('hidden');
            showNotification("⚠️ Client state storage wiped cleanly.");
        });
    }

    // 5. LIVE ACCOMMODATION DATA INDEX ASSIGNER TELEMETRY FLOW (BOOKING PIPELINE)
    bookButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const card = e.target.closest('.hotel-card');
            const hotelName = card.dataset.name;
            const hotelPrice = card.dataset.price;

            activeBookedHotel = { name: hotelName, price: hotelPrice };

            // Update live dashboard card block strings injection index
            if (accommodationView) {
                accommodationView.innerHTML = `
                    <div class="booked-stay-title"><i class="fas fa-check-circle"></i> ${activeBookedHotel.name}</div>
                    <p><strong>Pricing Parameter:</strong> ₹${parseInt(activeBookedHotel.price).toLocaleString('en-IN')}/night selected</p>
                    <p style="font-size:0.8rem; margin-top:6px; opacity:0.75;"><i class="fas fa-sync-alt fa-spin"></i> Synchronization status: Live tracking active...</p>
                `;
            }

            showNotification(`🛎️ Pipeline Linked: ${hotelName} appended to your client dashboard metrics!`);
        });
    });

    // 6. GLOBAL GLASS BLUR SCROLL INTERACTION TRANSITIONS MAP
    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
});