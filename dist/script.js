const form = document.querySelector('form');
const emailInput = document.getElementById('email');
const errorMsg = document.querySelector('.error-message');
const successMsg = document.querySelector('.success-message');
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

emailInput.addEventListener('focus', () => {
	emailInput.classList.remove('invalid', 'valid');
	errorMsg.classList.add('hidden');
	successMsg.classList.add('hidden');
	errorMsg.textContent = 'Please enter a valid email address';
});

form.addEventListener('submit', e => {
	e.preventDefault();

	const email = emailInput.value.trim();
	const isValid = emailRegex.test(email);

	emailInput.classList.remove('invalid', 'valid');

	if (!isValid) {
		emailInput.classList.add('invalid');
		errorMsg.classList.remove('hidden');
		successMsg.classList.add('hidden');
		return;
	}

	fetch('/backend.php', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({ email }),
	}).then(res => {
		if (res.ok) {
			emailInput.classList.add('valid');
			errorMsg.classList.add('hidden');
			successMsg.classList.remove('hidden');
			successMsg.classList.add('flex');
			setTimeout(() => {
				form.reset();
				emailInput.classList.remove('valid');
				successMsg.classList.add('hidden');
				successMsg.classList.remove('flex');
			}, 2000);
		} else {
			emailInput.classList.add('invalid');
			errorMsg.classList.remove('hidden');
			successMsg.classList.add('hidden');
			errorMsg.textContent = 'Failed to send email. Please try again.';
		}
	});
});
