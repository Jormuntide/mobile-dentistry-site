/* ============================================
   CareSmile Mobile Dentistry — App Logic
   ============================================ */

// --- FIREBASE CONFIG (replace with YOUR project!) ---
const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    projectId: "YOUR_PROJECT_ID",
    storageBucket: "YOUR_PROJECT.appspot.com",
    messagingSenderId: "YOUR_SENDER_ID",
    appId: "YOUR_APP_ID"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();

// --- MOBILE MENU TOGGLE ---
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuBtn.classList.toggle('open');
});

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuBtn.classList.remove('open');
    });
});

// --- BOOKING FORM SUBMISSION ---
const bookingForm = document.getElementById('bookingForm');
const submitBtn = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Disable button & show loading
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    submitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';

    // Gather form data
    const formData = {
        firstName: document.getElementById('firstName').value.trim(),
        lastName: document.getElementById('lastName').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        address: document.getElementById('address').value.trim(),
        service: document.getElementById('service').value,
        date: document.getElementById('date').value,
        insurance: document.getElementById('insurance').value.trim(),
        memberId: document.getElementById('memberId').value.trim(),
        notes: document.getElementById('notes').value.trim(),
        submittedAt: firebase.firestore.FieldValue.serverTimestamp(),
        status: 'pending'
    };

    try {
        // Save to Firestore
        await db.collection('bookings').add(formData);

        // Show success message
        bookingForm.style.display = 'none';
        formSuccess.style.display = 'block';

        // Scroll to success
        formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });

    } catch (error) {
        console.error('Error saving booking:', error);
        alert('Something went wrong. Please try again or call us at (555) 123-4567.');
    } finally {
        submitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
    }
});

// --- RESET FORM ---
function resetForm() {
    bookingForm.reset();
    bookingForm.style.display = 'block';
    formSuccess.style.display = 'none';
}

// ============================================
// PROVIDER SIGN-UP → GOOGLE SHEETS
// ============================================

// ⚠️ REPLACE THIS with your Google Apps Script Web App URL
// See GOOGLE_SHEETS_SETUP.md for instructions
const GOOGLE_SHEETS_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL';

const providerForm = document.getElementById('providerForm');
const providerSubmitBtn = document.getElementById('providerSubmitBtn');
const providerSuccess = document.getElementById('providerSuccess');

providerForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Disable button & show loading
    const btnText = providerSubmitBtn.querySelector('.btn-text');
    const btnLoading = providerSubmitBtn.querySelector('.btn-loading');
    providerSubmitBtn.disabled = true;
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';

    // Gather form data
    const providerData = {
        name: document.getElementById('providerName').value.trim(),
        email: document.getElementById('providerEmail').value.trim(),
        phone: document.getElementById('providerPhone').value.trim(),
        location: document.getElementById('providerLocation').value.trim(),
        specialty: document.getElementById('providerSpecialty').value,
        license: document.getElementById('providerLicense').value.trim(),
        submittedAt: new Date().toISOString()
    };

    try {
        // Send to Google Sheets via Apps Script
        const response = await fetch(GOOGLE_SHEETS_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(providerData)
        });

        // Show success (no-cors always returns opaque response)
        providerForm.style.display = 'none';
        providerSuccess.style.display = 'block';
        providerSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });

    } catch (error) {
        console.error('Error submitting provider info:', error);
        alert('Something went wrong. Please try again or email us at hello@caresmile.com');
    } finally {
        providerSubmitBtn.disabled = false;
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
    }
});

function resetProviderForm() {
    providerForm.reset();
    providerForm.style.display = 'block';
    providerSuccess.style.display = 'none';
}

// --- SMOOTH SCROLL for Safari ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// --- NAVBAR SCROLL EFFECT ---
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.08)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});
