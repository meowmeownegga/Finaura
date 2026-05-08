// quote.js — interactive logic for Get a Quote page

// --- Blob parallax ---
const blobs = document.querySelectorAll('.blob');
let mouseX = 0, mouseY = 0, destX = 0, destY = 0;
document.addEventListener('mousemove', (e) => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 60;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 60;
});
function render() {
  destX += (mouseX - destX) * 0.05;
  destY += (mouseY - destY) * 0.05;
  blobs.forEach((blob, i) => {
    const m = i % 2 === 0 ? 1 : -1;
    const s = 1 + Math.sin(Date.now() * 0.001 + i) * 0.05;
    blob.style.transform = `translate(${destX * m}px, ${destY * m}px) scale(${s})`;
  });
  requestAnimationFrame(render);
}
render();

// --- Scroll reveal ---
const observer = new IntersectionObserver(
  (entries, obs) => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } }),
  { threshold: 0.1 }
);
document.querySelectorAll('.reveal-anim').forEach(el => observer.observe(el));

// --- Chip selection ---
document.querySelectorAll('.chip-group').forEach(group => {
  group.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      group.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });
});

// --- Magnetic Submit Button ---
const submitBtn = document.getElementById('submitBtn');
submitBtn.addEventListener('mousemove', (e) => {
  const rect = submitBtn.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width / 2;
  const y = e.clientY - rect.top - rect.height / 2;
  submitBtn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px) translateY(-3px)`;
});
submitBtn.addEventListener('mouseleave', () => {
  submitBtn.style.transform = `translate(0, 0)`;
});

// --- Form Validation & Email Submission ---
const form = document.getElementById('quotaForm');
const successMsg = document.getElementById('successMsg');
const btnLabel = document.getElementById('btn-label');
const btnIcon = document.getElementById('btn-icon');

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  let valid = true;

  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const brandInput = document.getElementById('brand');
  const phoneInput = document.getElementById('phone');
  const messageInput = document.getElementById('message');

  // Get chip selections
  const garmentChip = document.querySelector('#garmentChips .chip.active');
  const styleChip = document.querySelector('#styleChips .chip.active');

  [nameInput, emailInput, brandInput].forEach(el => el.classList.remove('error'));

  if (!nameInput.value.trim()) { nameInput.classList.add('error'); valid = false; }
  if (!brandInput.value.trim()) { brandInput.classList.add('error'); valid = false; }
  if (!validateEmail(emailInput.value)) { emailInput.classList.add('error'); valid = false; }

  if (!valid) return;

  // Show loading state
  submitBtn.disabled = true;
  btnLabel.innerText = 'Sending...';
  btnIcon.innerText = 'hourglass_top';

  const payload = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    'Brand / Studio': brandInput.value.trim(),
    Phone: phoneInput.value.trim() || 'Not provided',
    'Number of Garments': garmentChip ? garmentChip.dataset.value : 'Not selected',
    'Preferred Style': styleChip ? styleChip.dataset.value : 'Not selected',
    'Additional Notes': messageInput.value.trim() || 'None',
    _subject: `🎨 New Finaura Quote: ${brandInput.value.trim()}`,
    _template: 'table',
    _captcha: 'false'
  };

  try {
    const response = await fetch('https://formsubmit.co/ajax/devchat0003@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (response.ok && data.success === "true") {
      // Hide form fields, show success
      form.querySelectorAll('.form-row, .form-group, .btn-submit').forEach(el => el.style.display = 'none');
      successMsg.classList.add('show');
    } else {
      throw new Error(data.message || 'Submission failed');
    }
  } catch (err) {
    // Reset button on error
    submitBtn.disabled = false;
    btnLabel.innerText = 'Try again';
    btnIcon.innerText = 'refresh';
    alert(`FormSubmit Error: ${err.message}\n\nIf this is your first time submitting, please use a standard form submission to activate the email, or check your inbox for an activation link.`);
    console.error('Form submission error:', err);
  }
});
