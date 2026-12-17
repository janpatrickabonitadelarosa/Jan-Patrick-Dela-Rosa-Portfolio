document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyBtnLabel = document.getElementById('copyBtnLabel');
  const recipientEmailText = document.getElementById('recipientEmailText');
  const mailForm = document.getElementById('emailMessageForm');
  const formFeedback = document.getElementById('formFeedback');

  // Replace with your real Formspree endpoint URL (e.g. https://formspree.io/f/mqakpzyv)
  const FORMSPREE_ENDPOINT = 'YOUR_FORMSPREE_ENDPOINT';

  // Mobile menu toggle
  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', (event) => {
      event.stopPropagation();
      navMenu.classList.toggle('open');
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
      });
    });

    document.addEventListener('click', (event) => {
      if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
        navMenu.classList.remove('open');
      }
    });
  }

  // Copy recipient email (To)
  if (copyEmailBtn && recipientEmailText) {
    copyEmailBtn.addEventListener('click', async () => {
      const emailAddr = recipientEmailText.textContent.trim();
      try {
        await navigator.clipboard.writeText(emailAddr);
        copyEmailBtn.classList.add('copied');
        if (copyBtnLabel) copyBtnLabel.textContent = 'Copied';
        setTimeout(() => {
          copyEmailBtn.classList.remove('copied');
          if (copyBtnLabel) copyBtnLabel.textContent = 'Copy';
        }, 1800);
      } catch (err) {
        if (formFeedback) {
          formFeedback.textContent = `Recipient email: ${emailAddr}`;
        }
      }
    });
  }

  // Send message directly via Formspree if configured; otherwise fall back to mailto
  if (mailForm) {
    mailForm.addEventListener('submit', async (event) => {
      event.preventDefault();

      const toVal = document.getElementById('toEmail')?.value.trim() || 'janpatrickabonitadelarosa@gmail.com';
      const fromVal = document.getElementById('fromEmail')?.value.trim() || '';
      const nameVal = document.getElementById('senderName')?.value.trim() || '';
      const subjectVal = document.getElementById('mailSubject')?.value.trim() || 'Portfolio Inquiry';
      const bodyVal = document.getElementById('mailBody')?.value.trim() || '';
      const submitBtn = mailForm.querySelector('.submit-btn');

      const hasEndpoint =
        FORMSPREE_ENDPOINT &&
        !FORMSPREE_ENDPOINT.includes('YOUR_FORMSPREE_ENDPOINT') &&
        FORMSPREE_ENDPOINT.startsWith('https://');

      if (!hasEndpoint) {
        const formattedBody = [
          `To: ${toVal}`,
          `From: ${fromVal}`,
          `Name: ${nameVal}`,
          '',
          bodyVal
        ].join('\n');

        const mailtoUrl =
          `mailto:${encodeURIComponent(toVal)}` +
          `?subject=${encodeURIComponent(subjectVal)}` +
          `&body=${encodeURIComponent(formattedBody)}`;

        if (formFeedback) {
          formFeedback.textContent =
            'No live email endpoint set yet — opening mail app (or set FORMSPREE_ENDPOINT in contact.js to send directly).';
        }
        window.location.href = mailtoUrl;
        return;
      }

      try {
        if (submitBtn) submitBtn.disabled = true;
        if (formFeedback) formFeedback.textContent = 'Sending message...';

        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify({
            to: toVal,
            email: fromVal,
            _replyto: fromVal,
            name: nameVal,
            subject: subjectVal,
            message: `From: ${fromVal}\nName: ${nameVal}\n\n${bodyVal}`
          })
        });

        if (!response.ok) {
          throw new Error('Failed to send');
        }

        if (formFeedback) {
          formFeedback.textContent = `Sent to ${toVal} (From: ${fromVal}).`;
        }
        mailForm.reset();
        const toInput = document.getElementById('toEmail');
        if (toInput) toInput.value = toVal;
      } catch (error) {
        if (formFeedback) {
          formFeedback.textContent = 'Hindi naipadala sa ngayon. Pakisubukan muli o i-copy ang email sa kaliwa.';
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }
});