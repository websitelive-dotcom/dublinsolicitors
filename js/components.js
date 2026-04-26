// Shared Header & Footer Components for Gary Matthews Solicitors

function renderHeader(activePage) {
    const services = [
        { label: 'Car Accident Claims', href: 'car-accident-claims.html' },
        { label: 'Whiplash Claims', href: 'whiplash-claims.html' },
        { label: 'Medical Negligence', href: 'medical-negligence.html' },
        { label: 'Professional Negligence', href: 'professional-negligence.html' },
        { label: 'Financial Negligence', href: 'financial-negligence.html' },
        { label: 'No-Win No-Fee Solicitors', href: 'no-win-no-fee.html' },
        { label: 'Personal Injury Claims', href: 'personal-injury-claims.html' },
    ];
    const ddItems = services.map(s =>
        `<li><a href="${s.href}">${s.label}</a></li>`
    ).join('');

    document.getElementById('site-header').innerHTML = `
    <div class="top-bar">
        <div class="top-bar-inner">
            <div class="top-bar-left">
                <div class="tb-item"><i class="fas fa-phone-alt"></i><a href="tel:+35319036407">+353 1 903 6407</a></div>
                <div class="tb-item"><i class="fas fa-envelope"></i><a href="mailto:thomas@4sdmarketing.com">thomas@4sdmarketing.com</a></div>
                <div class="tb-item"><i class="fas fa-clock"></i> Monday – Sunday: Open 24 Hours</div>
            </div>
            <div class="top-bar-right">
                <a href="https://x.com/dublinlawfirm" target="_blank" rel="noopener" title="X/Twitter"><i class="fab fa-x-twitter"></i></a>
                <a href="https://www.instagram.com/garymatthewssolicitors/" target="_blank" rel="noopener" title="Instagram"><i class="fab fa-instagram"></i></a>
                <a href="https://www.linkedin.com/company/gary-matthews-solicitors/" target="_blank" rel="noopener" title="LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                <a href="https://www.youtube.com/channel/UCqpR0mxknjF55PgtFfmzCWA" target="_blank" rel="noopener" title="YouTube"><i class="fab fa-youtube"></i></a>
                <a href="https://www.tiktok.com/@garymatthewssolicitors" target="_blank" rel="noopener" title="TikTok"><i class="fab fa-tiktok"></i></a>
            </div>
        </div>
    </div>
    <header>
        <div class="header-inner">
            <a href="index.html" class="logo">
                <img src="https://www.personalinjurysolicitorsdublin.info/wp-content/uploads/2021/03/logo-gray.png" alt="Gary Matthews Solicitors - Injury Law">
            </a>
            <button class="hamburger" aria-label="Toggle navigation">
                <span></span><span></span><span></span>
            </button>
            <nav>
                <ul>
                    <li><a href="index.html" ${activePage==='home'?'class="active"':''}>Home</a></li>
                    <li class="has-dropdown">
                        <a href="#" ${activePage==='services'?'class="active"':''}>Our Services</a>
                        <ul class="dropdown-menu">${ddItems}</ul>
                    </li>
                    <li><a href="about.html" ${activePage==='about'?'class="active"':''}>About Us</a></li>
                    <li><a href="contact.html" ${activePage==='contact'?'class="active"':''}>Contact Us</a></li>
                    <li class="nav-cta"><a href="tel:+35319036407"><i class="fas fa-phone-alt"></i> Call Now</a></li>
                </ul>
            </nav>
        </div>
    </header>`;
}

function renderFooter() {
    document.getElementById('site-footer').innerHTML = `
    <footer>
        <div class="footer-top">
            <div class="footer-grid">
                <div class="footer-col footer-about">
                    <div class="footer-logo">
                        <img src="https://www.personalinjurysolicitorsdublin.info/wp-content/uploads/2021/03/logo-gray.png" alt="Gary Matthews Solicitors Logo">
                    </div>
                    <p>Gary Matthews Solicitors is a leading personal injury and medical negligence law firm based in Dublin 7, serving clients across all of Ireland. We are committed to securing the best possible outcomes for every client.</p>
                    <div class="footer-socials">
                        <a href="https://x.com/dublinlawfirm" target="_blank" rel="noopener"><i class="fab fa-x-twitter"></i></a>
                        <a href="https://www.instagram.com/garymatthewssolicitors/" target="_blank" rel="noopener"><i class="fab fa-instagram"></i></a>
                        <a href="https://www.linkedin.com/company/gary-matthews-solicitors/" target="_blank" rel="noopener"><i class="fab fa-linkedin-in"></i></a>
                        <a href="https://www.youtube.com/channel/UCqpR0mxknjF55PgtFfmzCWA" target="_blank" rel="noopener"><i class="fab fa-youtube"></i></a>
                        <a href="https://www.tiktok.com/@garymatthewssolicitors" target="_blank" rel="noopener"><i class="fab fa-tiktok"></i></a>
                    </div>
                    <div class="partner-sites" style="margin-top:18px;">
                        <strong>Our Sister Sites</strong>
                        <div class="partner-sites-links">
                            <a href="https://www.gmsolicitors.com/" target="_blank" rel="noopener">www.gmsolicitors.com</a>
                            <a href="https://www.irelandpersonalinjuryadvice.com/" target="_blank" rel="noopener">www.irelandpersonalinjuryadvice.com</a>
                            <a href="https://www.gmpersonalinjurysolicitors.com/" target="_blank" rel="noopener">www.gmpersonalinjurysolicitors.com</a>
                        </div>
                    </div>
                </div>
                <div class="footer-col">
                    <h4>Our Services</h4>
                    <div class="footer-links">
                        <a href="car-accident-claims.html">Car Accident Claims</a>
                        <a href="whiplash-claims.html">Whiplash Claims</a>
                        <a href="medical-negligence.html">Medical Negligence</a>
                        <a href="professional-negligence.html">Professional Negligence</a>
                        <a href="financial-negligence.html">Financial Negligence</a>
                        <a href="no-win-no-fee.html">No-Win No-Fee</a>
                        <a href="personal-injury-claims.html">Personal Injury Claims</a>
                    </div>
                </div>
                <div class="footer-col">
                    <h4>Quick Links</h4>
                    <div class="footer-links">
                        <a href="index.html">Home</a>
                        <a href="about.html">About Us</a>
                        <a href="contact.html">Contact Us</a>
                        <a href="personal-injury-claims.html">Make a Claim</a>
                        <a href="no-win-no-fee.html">No Win No Fee</a>
                    </div>
                </div>
                <div class="footer-col">
                    <h4>Contact Information</h4>
                    <div class="footer-contact-item"><i class="fas fa-map-marker-alt"></i><span>Ormond Building, Ormond Quay Upper, Dublin 7, Ireland</span></div>
                    <div class="footer-contact-item"><i class="fas fa-phone-alt"></i><a href="tel:+35319036407">+353 1 903 6407</a></div>
                    <div class="footer-contact-item"><i class="fas fa-envelope"></i><a href="mailto:thomas@4sdmarketing.com">thomas@4sdmarketing.com</a></div>
                    <div class="footer-contact-item"><i class="fas fa-clock"></i><span>Monday – Sunday: Open 24 Hours</span></div>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <div class="footer-bottom-inner">
                <p>© 2025 Gary Matthews Solicitors – Injury Law. All rights reserved. Dublin 7, Ireland.</p>
                <div class="footer-bottom-links">
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Use</a>
                    <a href="contact.html">Contact</a>
                </div>
            </div>
        </div>
    </footer>`;
}

// Sidebar for service pages
function renderSidebar(activeService) {
    const services = [
        { label: 'Car Accident Claims', href: 'car-accident-claims.html' },
        { label: 'Whiplash Claims', href: 'whiplash-claims.html' },
        { label: 'Medical Negligence', href: 'medical-negligence.html' },
        { label: 'Professional Negligence', href: 'professional-negligence.html' },
        { label: 'Financial Negligence', href: 'financial-negligence.html' },
        { label: 'No-Win No-Fee Solicitors', href: 'no-win-no-fee.html' },
        { label: 'Personal Injury Claims', href: 'personal-injury-claims.html' },
    ];
    const sidebarEl = document.getElementById('service-sidebar');
    if (!sidebarEl) return;

    const serviceLinks = services.map(s =>
        `<li><a href="${s.href}" ${s.href === activeService ? 'class="active-service"' : ''}>${s.label} <i class="fas fa-chevron-right"></i></a></li>`
    ).join('');

    sidebarEl.innerHTML = `
    <div class="service-sidebar">
        <div class="sidebar-card">
            <div class="sidebar-card-header">All Practice Areas</div>
            <div class="sidebar-card-body">
                <ul class="sidebar-services">${serviceLinks}</ul>
            </div>
        </div>
        <div class="sidebar-card">
            <div class="sidebar-card-header">Contact Us</div>
            <div class="sidebar-card-body">
                <div class="sidebar-contact-item"><i class="fas fa-phone-alt"></i><div><strong>Phone</strong><a href="tel:+35319036407">+353 1 903 6407</a></div></div>
                <div class="sidebar-contact-item"><i class="fas fa-envelope"></i><div><strong>Email</strong><a href="mailto:thomas@4sdmarketing.com">thomas@4sdmarketing.com</a></div></div>
                <div class="sidebar-contact-item"><i class="fas fa-map-marker-alt"></i><div><strong>Address</strong><span>Ormond Building, Ormond Quay Upper, Dublin 7</span></div></div>
                <div class="sidebar-contact-item"><i class="fas fa-clock"></i><div><strong>Hours</strong><span>Mon–Sun: Open 24 Hours</span></div></div>
            </div>
        </div>
        <div class="sidebar-cta">
            <h4>Ready to Claim?</h4>
            <p>Get a free, no-obligation consultation with one of our specialists today.</p>
            <a href="tel:+35319036407"><i class="fas fa-phone-alt"></i> +353 1 903 6407</a>
            <a href="contact.html" class="phone-cta">Send an Enquiry</a>
        </div>
    </div>`;
}
