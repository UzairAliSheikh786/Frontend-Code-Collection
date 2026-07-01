// Signup form validation
(function () {
    function strengthScore(pw) {
        if (!pw) return 0;
        let score = Math.min(6, pw.length) * 6;
        if (/([A-Z])/.test(pw)) score += 10;
        if (/([0-9])/.test(pw)) score += 10;
        if (/([^A-Za-z0-9])/.test(pw)) score += 14;
        return Math.min(100, score);
    }
    
    function barColorByScore(score) {
        if (score < 30) return 'linear-gradient(90deg,var(--error),#ff907a)';
        if (score < 60) return 'linear-gradient(90deg,#ffd166,var(--accent-1))';
        return 'linear-gradient(90deg,var(--accent-1),var(--accent-2))';
    }
    
    document.addEventListener('DOMContentLoaded', () => {
        const form = document.getElementById('signup-form');
        const btn = document.getElementById('submit-btn');
        const status = document.getElementById('status');
        const pw = document.getElementById('password');
        const confirm = document.getElementById('confirm');
        const toggle = document.getElementById('pw-toggle');
        const strengthBar = document.getElementById('strength-bar');

        // Password visibility toggle
        toggle?.addEventListener('click', () => {
            const isPassword = pw.type === 'password';
            pw.type = isPassword ? 'text' : 'password';
            confirm.type = isPassword ? 'text' : 'password';
            toggle.setAttribute('aria-label', isPassword ? 'Hide password' : 'Show password');
        });
        
        // Password strength indicator
        pw?.addEventListener('input', () => {
            const score = strengthScore(pw.value);
            if (strengthBar) {
                strengthBar.style.width = score + '%';
                strengthBar.style.background = barColorByScore(score);
            }
        });
        
        // Form validation function
        function validate() {
            const name = form.name.value.trim();
            const email = form.email.value.trim();
            const pass = pw.value;
            const conf = confirm.value;
            
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            const ok = name && 
                      email && 
                      emailRegex.test(email) && 
                      pass.length >= 6 && 
                      pass === conf;
            
            btn.disabled = !ok;
            return ok;
        }

        // Add validation listeners to all inputs
        form.querySelectorAll('input').forEach(i =>
            i.addEventListener('input', validate)
        );
        
        // Initial validation
        validate();

        // Form submission handler
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (!validate()) return;
            
            btn.classList.add('loading');
            
            setTimeout(() => {
                btn.classList.remove('loading');
                status.hidden = false;
                status.textContent = 'Account created - welcome to Makos Tech!';
                
                setTimeout(() => status.hidden = true, 4500);
                form.reset();
                if (strengthBar) strengthBar.style.width = '0%';
                validate();
            }, 1000);
        });

        // Google sign-in demo
        document.getElementById('google-sign')?.addEventListener('click', () => {
            status.hidden = false;
            status.textContent = 'Redirecting to Google (demo)...';
            setTimeout(() => status.hidden = true, 1600);
        });

        // GitHub sign-in demo
        document.getElementById('github-sign')?.addEventListener('click', () => {
            status.hidden = false;
            status.textContent = 'Redirecting to GitHub (demo)...';
            setTimeout(() => status.hidden = true, 1600);
        });
    });
})();