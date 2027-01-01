// Front-end-only signup form validation demo.
(function () {
    function strengthScore(password) {
        if (!password) return 0;

        let score = Math.min(6, password.length) * 6;
        if (/[A-Z]/.test(password)) score += 10;
        if (/[0-9]/.test(password)) score += 10;
        if (/[^A-Za-z0-9]/.test(password)) score += 14;

        return Math.min(100, score);
    }

    function barColorByScore(score) {
        if (score < 30) return 'linear-gradient(90deg,var(--error),#ff907a)';
        if (score < 60) return 'linear-gradient(90deg,#ffd166,var(--accent-1))';
        return 'linear-gradient(90deg,var(--accent-1),var(--accent-2))';
    }

    document.addEventListener('DOMContentLoaded', () => {
        const form = document.getElementById('signup-form');
        const status = document.getElementById('status');
        const password = document.getElementById('password');
        const confirmPassword = document.getElementById('confirm');
        const toggle = document.getElementById('pw-toggle');
        const strengthBar = document.getElementById('strength-bar');

        if (!form || !status || !password || !confirmPassword) return;

        // Use form.elements to avoid collisions with built-in form properties,
        // such as HTMLFormElement.name.
        const nameInput = form.elements.namedItem('name');
        const emailInput = form.elements.namedItem('email');
        const submitButton = document.getElementById('submit-btn');

        if (!nameInput || !emailInput || !submitButton) return;

        function showStatus(message) {
            status.hidden = false;
            status.textContent = message;
        }

        // Password visibility toggle.
        toggle?.addEventListener('click', () => {
            const showPassword = password.type === 'password';
            password.type = showPassword ? 'text' : 'password';
            confirmPassword.type = showPassword ? 'text' : 'password';
            toggle.setAttribute('aria-label', showPassword ? 'Hide password' : 'Show password');
        });

        // Password strength indicator is a visual estimate, not a security assessment.
        password.addEventListener('input', () => {
            const score = strengthScore(password.value);
            if (strengthBar) {
                strengthBar.style.width = score + '%';
                strengthBar.style.background = barColorByScore(score);
            }
        });

        function validate() {
            const name = nameInput.value.trim();
            const email = emailInput.value.trim();
            const pass = password.value;
            const confirmation = confirmPassword.value;
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            const valid = Boolean(
                name &&
                emailPattern.test(email) &&
                pass.length >= 6 &&
                pass === confirmation
            );

            submitButton.disabled = !valid;
            return valid;
        }

        form.querySelectorAll('input').forEach(input => {
            input.addEventListener('input', validate);
        });

        validate();

        form.addEventListener('submit', event => {
            event.preventDefault();
            if (!validate()) return;

            submitButton.disabled = true;
            submitButton.classList.add('loading');
            showStatus('Validating demo form…');

            window.setTimeout(() => {
                submitButton.classList.remove('loading');
                showStatus('Demo only: the form was validated locally. No account was created and no data was sent.');
                form.reset();
                if (strengthBar) {
                    strengthBar.style.width = '0%';
                    strengthBar.style.background = '';
                }
                validate();
            }, 500);
        });

        // These controls are placeholders; no OAuth provider is configured.
        document.getElementById('google-sign')?.addEventListener('click', () => {
            showStatus('Google sign-in is a demo placeholder. OAuth is not configured.');
        });

        document.getElementById('github-sign')?.addEventListener('click', () => {
            showStatus('GitHub sign-in is a demo placeholder. OAuth is not configured.');
        });
    });
})();
