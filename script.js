// Toggle password visibility
function togglePassword() {
  const passwordInput = document.getElementById('password');
  const toggleIcon = document.querySelector('.password-toggle');
  
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    toggleIcon.textContent = '🙈';
  } else {
    passwordInput.type = 'password';
    toggleIcon.textContent = '👁️';
  }
}

// Form submission with loading animation
document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  
  const btnText = document.getElementById('btnText');
  const loading = document.getElementById('loading');
  const btn = document.querySelector('.btn-login');
  
  btnText.style.display = 'none';
  loading.style.display = 'block';
  btn.style.pointerEvents = 'none';
  
  // Simulasi proses login
  setTimeout(() => {
    alert('Login berhasil! 🎉\nSelamat datang di Jono Petshop!');
    btnText.style.display = 'inline';
    loading.style.display = 'none';
    btn.style.pointerEvents = 'auto';
  }, 2000);
});

// Social login function
function socialLogin(platform) {
  alert(`Login dengan ${platform} akan segera tersedia! 🚀`);
}

// Input focus animation
const inputs = document.querySelectorAll('.form-input');
inputs.forEach(input => {
  input.addEventListener('focus', function() {
    this.parentElement.parentElement.style.transform = 'scale(1.02)';
    this.parentElement.parentElement.style.transition = 'transform 0.2s ease';
  });
  
  input.addEventListener('blur', function() {
    this.parentElement.parentElement.style.transform = 'scale(1)';
  });
});