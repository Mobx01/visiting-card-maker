// ============================================
// COMBINED JAVASCRIPT FILE
// All authentication, dashboard, and customization logic
// ============================================

// ============================================
// AUTHENTICATION FUNCTIONS (from auth.js)
// ============================================

// Tab switching functionality
function showTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Remove active class from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(tabName + '-tab').classList.add('active');

    // Set active button
    event.target.classList.add('active');
}

// Handle login form submission (if login form exists)
if (document.getElementById('login-form')) {
    document.getElementById('login-form').addEventListener('submit', async function(e) {
        e.preventDefault();

        const formData = new FormData(this);
        const messageDiv = document.getElementById('login-message');

        try {
            const response = await fetch('login.php', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                messageDiv.textContent = result.message;
                messageDiv.className = 'message success';

                // Redirect to dashboard after 1 second
                setTimeout(() => {
                    window.location.href = 'dashboard.php';
                }, 1000);
            } else {
                messageDiv.textContent = result.message;
                messageDiv.className = 'message error';
            }
        } catch (error) {
            messageDiv.textContent = 'An error occurred. Please try again.';
            messageDiv.className = 'message error';
        }
    });
}

// Handle registration form submission (if register form exists)
if (document.getElementById('register-form')) {
    document.getElementById('register-form').addEventListener('submit', async function(e) {
        e.preventDefault();

        const formData = new FormData(this);
        const messageDiv = document.getElementById('register-message');

        try {
            const response = await fetch('register.php', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                messageDiv.textContent = result.message;
                messageDiv.className = 'message success';

                // Clear form
                this.reset();

                // Switch to login tab after 2 seconds
                setTimeout(() => {
                    document.querySelector('.tab-btn').click();
                }, 2000);
            } else {
                messageDiv.textContent = result.message;
                messageDiv.className = 'message error';
            }
        } catch (error) {
            messageDiv.textContent = 'An error occurred. Please try again.';
            messageDiv.className = 'message error';
        }
    });
}

// ============================================
// DASHBOARD FUNCTIONS (from dashboard.js)
// ============================================

// Format selection
function selectFormat(formatNumber) {
    document.getElementById('format' + formatNumber).checked = true;
}

// Logo preview (if logo input exists)
if (document.getElementById('card-logo')) {
    document.getElementById('card-logo').addEventListener('change', function(e) {
        const file = e.target.files[0];
        const preview = document.getElementById('logo-preview');

        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                preview.innerHTML = `<img src="${e.target.result}" alt="Logo Preview">`;
            };
            reader.readAsDataURL(file);
        }
    });
}

// Handle card details form submission (if card form exists)
if (document.getElementById('card-details-form')) {
    document.getElementById('card-details-form').addEventListener('submit', async function(e) {
        e.preventDefault();

        const formData = new FormData(this);

        try {
            const response = await fetch('save_card.php', {
                method: 'POST',
                body: formData
            });

            const result = await response.json();

            if (result.success) {
                // Redirect to customize page
                window.location.href = 'customize.php';
            } else {
                alert('Error: ' + result.message);
            }
        } catch (error) {
            alert('An error occurred. Please try again.');
            console.error(error);
        }
    });
}

// ============================================
// CUSTOMIZATION FUNCTIONS (from customize.js)
// ============================================

// Initialize card on page load (if cardData exists)
if (typeof cardData !== 'undefined') {
    document.addEventListener('DOMContentLoaded', function() {
        renderCard();
        updateColors();
    });
}

// Render the card based on format
function renderCard() {
    const card = document.getElementById('business-card');
    const format = cardData.format;

    let cardHTML = '';

    switch(format) {
        case '1':
            cardHTML = `
                <img src="${cardData.logo}" alt="Logo" class="card-logo">
                <div class="card-name editable" contenteditable="true">${cardData.full_name}</div>
                <div class="card-designation editable" contenteditable="true">${cardData.designation}, ${cardData.organization}</div>
                <div class="card-contact">
                    <span class="editable" contenteditable="true">${cardData.email}</span>
                    <br>
                    <span class="editable" contenteditable="true">${cardData.mobile}</span>
                    <br>
                    <span class="editable" contenteditable="true">www.${cardData.organization.toLowerCase().replace(/\s+/g, '')}.com</span>
                </div>
            `;
            break;

        case '2':
            cardHTML = `
                <div class="card-header">
                    <img src="${cardData.logo}" alt="Logo" class="card-logo">
                </div>
                <div class="card-body">
                    <div class="card-name editable" contenteditable="true">${cardData.full_name}</div>
                    <div class="card-designation editable" contenteditable="true">${cardData.designation}, ${cardData.organization}</div>
                </div>
                <div class="card-footer">
                    <span class="editable" contenteditable="true">${cardData.email}</span> | 
                    <span class="editable" contenteditable="true">${cardData.mobile}</span>
                    <br>
                    <span class="editable" contenteditable="true">www.${cardData.organization.toLowerCase().replace(/\s+/g, '')}.com</span>
                </div>
            `;
            break;

        case '3':
            cardHTML = `
                <div class="card-left">
                    <img src="${cardData.logo}" alt="Logo" class="card-logo">
                </div>
                <div class="card-right">
                    <div class="card-name editable" contenteditable="true">${cardData.full_name}</div>
                    <div class="card-designation editable" contenteditable="true">${cardData.designation}, ${cardData.organization}</div>
                    <div class="card-contact">
                        <span class="editable" contenteditable="true">${cardData.email}</span>
                        <br>
                        <span class="editable" contenteditable="true">${cardData.mobile}</span>
                        <br>
                        <span class="editable" contenteditable="true">www.${cardData.organization.toLowerCase().replace(/\s+/g, '')}.com</span>
                    </div>
                </div>
            `;
            break;

        case '4':
            cardHTML = `
                <div class="card-top">
                    <img src="${cardData.logo}" alt="Logo" class="card-logo">
                    <div class="card-name editable" contenteditable="true">${cardData.full_name}</div>
                    <div class="card-designation editable" contenteditable="true">${cardData.designation}, ${cardData.organization}</div>
                </div>
                <div class="card-footer">
                    <span class="editable" contenteditable="true">${cardData.email}</span> | 
                    <span class="editable" contenteditable="true">${cardData.mobile}</span>
                    <br>
                    <span class="editable" contenteditable="true">www.${cardData.organization.toLowerCase().replace(/\s+/g, '')}.com</span>
                </div>
            `;
            break;
    }

    card.innerHTML = cardHTML;
}

// Update card colors
function updateColors() {
    const card = document.getElementById('business-card');
    const primaryColor = document.getElementById('primary-color').value;
    const secondaryColor = document.getElementById('secondary-color').value;
    const textColor = document.getElementById('text-color').value;
    const format = cardData.format;

    // Apply colors based on format
    switch(format) {
        case '1':
            card.style.backgroundColor = primaryColor;
            card.style.color = textColor;
            break;

        case '2':
            const header = card.querySelector('.card-header');
            const footer = card.querySelector('.card-footer');
            if (header) {
                header.style.backgroundColor = primaryColor;
                header.style.color = textColor;
            }
            if (footer) {
                footer.style.backgroundColor = secondaryColor;
                footer.style.color = textColor;
            }
            break;

        case '3':
            const left = card.querySelector('.card-left');
            const right = card.querySelector('.card-right');
            if (left) {
                left.style.backgroundColor = secondaryColor;
            }
            if (right) {
                right.style.backgroundColor = primaryColor;
                right.style.color = textColor;
            }
            break;

        case '4':
            const cardFooter = card.querySelector('.card-footer');
            if (cardFooter) {
                cardFooter.style.backgroundColor = secondaryColor;
                cardFooter.style.color = textColor;
            }
            break;
    }
}

// Download card as JPG
function downloadCard() {
    const card = document.getElementById('business-card');

    // Temporarily remove editable outlines
    const editables = card.querySelectorAll('.editable');
    editables.forEach(el => {
        el.setAttribute('contenteditable', 'false');
        el.style.cursor = 'default';
    });

    html2canvas(card, {
        scale: 3,
        backgroundColor: null,
        logging: false,
        width: card.offsetWidth,
        height: card.offsetHeight
    }).then(canvas => {
        // Restore editables
        editables.forEach(el => {
            el.setAttribute('contenteditable', 'true');
            el.style.cursor = 'text';
        });

        // Convert to JPG and download
        canvas.toBlob(function(blob) {
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.download = `visiting-card-${Date.now()}.jpg`;
            link.href = url;
            link.click();
            URL.revokeObjectURL(url);
        }, 'image/jpeg', 0.95);
    });
}

// Save card to database
async function saveCard() {
    const card = document.getElementById('business-card');
    const primaryColor = document.getElementById('primary-color').value;
    const secondaryColor = document.getElementById('secondary-color').value;
    const textColor = document.getElementById('text-color').value;

    // Get edited content
    const nameEl = card.querySelector('.card-name');
    const designationEl = card.querySelector('.card-designation');

    const data = {
        card_id: cardData.id,
        full_name: nameEl ? nameEl.textContent : cardData.full_name,
        designation: designationEl ? designationEl.textContent.split(',')[0] : cardData.designation,
        organization: cardData.organization,
        email: cardData.email,
        mobile: cardData.mobile,
        primary_color: primaryColor,
        secondary_color: secondaryColor,
        text_color: textColor
    };

    try {
        const response = await fetch('update_card.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (result.success) {
            alert('Card saved successfully!');
        } else {
            alert('Error: ' + result.message);
        }
    } catch (error) {
        alert('An error occurred while saving.');
        console.error(error);
    }
}
