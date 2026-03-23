document.addEventListener('DOMContentLoaded', () => {
  const requestOtpBtn = document.getElementById('requestOtpBtn');
  const verifyLoginBtn = document.getElementById('verifyLoginBtn');
  const contactInput = document.getElementById('contactInput');
  const loginOtpGroup = document.getElementById('loginOtpGroup');
  const loginOtpCode = document.getElementById('loginOtpCode');
  const loginMessage = document.getElementById('loginMessage');
  
  let expectedOtp = null;

  requestOtpBtn.addEventListener('click', () => {
    const contactValue = contactInput.value.trim();
    if (!contactValue || !contactValue.includes('@')) {
      loginMessage.textContent = 'Please enter a valid email address.';
      loginMessage.className = 'helper-text text-error';
      loginOtpGroup.classList.remove('hidden'); 
      return;
    }

    // Simulate sending OTP
    expectedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    console.log(`[LOGIN SIMULATION] OTP for ${contactValue} is: ${expectedOtp}`);
    
    // Simulate real alert
    alert(`[System Verification]\n\nA one-time password has been sent to ${contactValue}.\n\nYour code is: ${expectedOtp}`);

    // Update UI state to OTP input phase
    loginMessage.textContent = 'OTP sent securely! Please check your inbox.';
    loginMessage.className = 'helper-text text-success';
    
    contactInput.disabled = true;
    requestOtpBtn.classList.add('hidden');
    loginOtpGroup.classList.remove('hidden');
    verifyLoginBtn.classList.remove('hidden');
    loginOtpCode.focus();
  });

  verifyLoginBtn.addEventListener('click', () => {
    if (loginOtpCode.value === expectedOtp) {
      loginMessage.textContent = 'Verified successfully! Redirecting...';
      loginMessage.className = 'helper-text text-success';
      
      // Store session securely (simulated via sessionStorage)
      sessionStorage.setItem('isAuthenticated', 'true');
      sessionStorage.setItem('userEmail', contactInput.value);
      
      // Redirect to the calculator app
      setTimeout(() => {
        window.location.href = 'index.html';
      }, 600);
      
    } else {
      loginMessage.textContent = 'Invalid OTP. Please try again.';
      loginMessage.className = 'helper-text text-error';
    }
  });
});
