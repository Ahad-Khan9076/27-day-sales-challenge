/**
 * 27-Day Sales & Business Development Challenge
 * Frontend JavaScript
 */

(function () {
  'use strict';

  // ============================================
  // CONFIGURATION
  // ============================================
  // Replace this URL with your deployed Google Apps Script Web App URL
  const GOOGLE_SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE';

  // Challenge start date: 21 December 2026, 00:00:00 PKT (UTC+5)
  // Using ISO string with timezone offset for consistency
  const CHALLENGE_START = new Date('2026-12-21T00:00:00+05:00');

  // ============================================
  // INITIALIZATION
  // ============================================
  document.addEventListener('DOMContentLoaded', () => {
    initLucideIcons();
    initHeader();
    initMobileMenu();
    initCountdown();
    initLearnCards();
    initFAQ();
    initSmoothScroll();
    initScrollReveal();
    initEnrollmentForm();
  });

  // ============================================
  // LUCIDE ICONS
  // ============================================
  function initLucideIcons() {
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }

  // ============================================
  // HEADER SCROLL
  // ============================================
  function initHeader() {
    const header = document.getElementById('header');
    if (!header) return;

    const onScroll = () => {
      if (window.scrollY > 20) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ============================================
  // MOBILE MENU
  // ============================================
  function initMobileMenu() {
    const toggle = document.getElementById('mobileToggle');
    const nav = document.getElementById('nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      nav.classList.toggle('open');
      document.body.style.overflow = nav.classList.contains('open') ? 'hidden' : '';
    });

    // Close on link click
    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        nav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  // ============================================
  // COUNTDOWN TIMER
  // ============================================
  function initCountdown() {
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    const countdownEl = document.getElementById('countdown');
    const messageEl = document.getElementById('countdownMessage');

    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

    function updateCountdown() {
      const now = new Date();
      const diff = CHALLENGE_START - now;

      if (diff <= 0) {
        // Challenge has started
        if (countdownEl) countdownEl.style.display = 'none';
        if (messageEl) messageEl.style.display = 'block';
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      daysEl.textContent = String(days).padStart(2, '0');
      hoursEl.textContent = String(hours).padStart(2, '0');
      minutesEl.textContent = String(minutes).padStart(2, '0');
      secondsEl.textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  // ============================================
  // LEARNING CARDS TOGGLE
  // ============================================
  function initLearnCards() {
    document.querySelectorAll('.learn-card').forEach(card => {
      const toggle = card.querySelector('.learn-toggle');
      if (!toggle) return;

      toggle.addEventListener('click', () => {
        const isOpen = card.classList.contains('open');
        card.classList.toggle('open');
        toggle.setAttribute('aria-expanded', !isOpen);
      });
    });
  }

  // ============================================
  // FAQ ACCORDION
  // ============================================
  function initFAQ() {
    document.querySelectorAll('.faq-item').forEach(item => {
      const question = item.querySelector('.faq-question');
      if (!question) return;

      question.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');

        // Close others
        document.querySelectorAll('.faq-item.open').forEach(other => {
          if (other !== item) {
            other.classList.remove('open');
            other.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
          }
        });

        item.classList.toggle('open');
        question.setAttribute('aria-expanded', !isOpen);
      });
    });
  }

  // ============================================
  // SMOOTH SCROLL
  // ============================================
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const headerHeight = document.getElementById('header')?.offsetHeight || 72;
          const top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 16;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      });
    });
  }

  // ============================================
  // SCROLL REVEAL
  // ============================================
  function initScrollReveal() {
    const elements = document.querySelectorAll(
      '.section-header, .learn-card, .phase-card, .step, .pricing-card, .audience-tag, .faq-item, .about-content, .about-visual, .experience-content, .experience-visual, .enroll-info, .enroll-form-container'
    );

    elements.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach(el => observer.observe(el));
  }

  // ============================================
  // ENROLLMENT FORM
  // ============================================
  function initEnrollmentForm() {
    const form = document.getElementById('enrollmentForm');
    const successScreen = document.getElementById('successScreen');
    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Clear previous errors
      clearErrors();

      // Validate
      if (!validateForm()) return;

      // Prepare data
      const formData = {
        fullName: document.getElementById('fullName').value.trim(),
        email: document.getElementById('email').value.trim().toLowerCase(),
        whatsapp: document.getElementById('whatsapp').value.trim(),
        profession: document.getElementById('profession').value,
        experience: document.getElementById('experience').value,
        preference: document.getElementById('preference').value,
        reason: document.getElementById('reason').value.trim(),
        linkedin: document.getElementById('linkedin').value.trim(),
        fiverr: document.getElementById('fiverr').value.trim(),
        upwork: document.getElementById('upwork').value.trim(),
      };

      // UI loading state
      setLoading(true);

      try {
        // Check if URL is configured
        if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes('YOUR_GOOGLE_APPS_SCRIPT')) {
          // Demo mode: simulate success for local testing
          console.warn('Google Apps Script URL not configured. Running in demo mode.');
          await simulateSubmission(formData);
          showSuccess();
          return;
        }

        // Real submission to Google Apps Script
        const response = await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'cors',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });

        let result = null;
        const contentType = response.headers.get('content-type') || '';
        
        if (contentType.includes('application/json')) {
          result = await response.json();
        } else {
          const text = await response.text();
          try {
            result = JSON.parse(text);
          } catch {
            if (response.ok) {
              showSuccess();
              return;
            }
            throw new Error('Unexpected response from server');
          }
        }

        if (result && result.success) {
          showSuccess();
        } else {
          const msg = (result && result.error) ? result.error : 'Submission failed. Please try again.';
          showFormError(msg);
        }
      } catch (err) {
        console.error('Submission error:', err);
        
        if (GOOGLE_SCRIPT_URL && !GOOGLE_SCRIPT_URL.includes('YOUR_GOOGLE_APPS_SCRIPT')) {
          try {
            await submitViaFormEncoded(formData);
            showSuccess();
            return;
          } catch (fallbackErr) {
            console.error('Fallback submission also failed:', fallbackErr);
          }
        }

        showFormError('Unable to submit right now. Please check your connection and try again, or join the WhatsApp community directly.');
      } finally {
        setLoading(false);
      }
    });
  }

  function validateForm() {
    let valid = true;

    const fullName = document.getElementById('fullName').value.trim();
    if (!fullName || fullName.length < 2) {
      setError('fullName', 'Please enter your full name');
      valid = false;
    }

    const email = document.getElementById('email').value.trim();
    if (!email || !isValidEmail(email)) {
      setError('email', 'Please enter a valid email address');
      valid = false;
    }

    const whatsapp = document.getElementById('whatsapp').value.trim();
    if (!whatsapp || whatsapp.replace(/\D/g, '').length < 10) {
      setError('whatsapp', 'Please enter a valid WhatsApp number');
      valid = false;
    }

    const profession = document.getElementById('profession').value;
    if (!profession) {
      setError('profession', 'Please select your profession');
      valid = false;
    }

    const experience = document.getElementById('experience').value;
    if (!experience) {
      setError('experience', 'Please select your experience level');
      valid = false;
    }

    const preference = document.getElementById('preference').value;
    if (!preference) {
      setError('preference', 'Please select enrollment preference');
      valid = false;
    }

    const reason = document.getElementById('reason').value.trim();
    if (!reason || reason.length < 10) {
      setError('reason', 'Please share why you want to join (at least 10 characters)');
      valid = false;
    }

    const privacy = document.getElementById('privacy').checked;
    if (!privacy) {
      setError('privacy', 'You must agree to continue');
      valid = false;
    }

    return valid;
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function setError(fieldId, message) {
    const field = document.getElementById(fieldId);
    const errorEl = document.getElementById(fieldId + 'Error');
    if (field) field.classList.add('error');
    if (errorEl) errorEl.textContent = message;
  }

  function clearErrors() {
    document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    document.querySelectorAll('.error-msg').forEach(el => (el.textContent = ''));
    const formError = document.getElementById('formError');
    if (formError) formError.remove();
  }

  function showFormError(message) {
    clearErrors();
    const form = document.getElementById('enrollmentForm');
    const errorDiv = document.createElement('div');
    errorDiv.id = 'formError';
    errorDiv.style.cssText = 'background:#FEF2F2;color:#EF4444;padding:12px 16px;border-radius:10px;margin-bottom:16px;font-size:0.9375rem;';
    errorDiv.textContent = message;
    form.insertBefore(errorDiv, form.firstChild);
  }

  function setLoading(loading) {
    const btn = document.getElementById('submitBtn');
    if (!btn) return;
    const text = btn.querySelector('.btn-text');
    const loadingEl = btn.querySelector('.btn-loading');
    btn.disabled = loading;
    if (text) text.style.display = loading ? 'none' : 'inline';
    if (loadingEl) loadingEl.style.display = loading ? 'inline-flex' : 'none';
    if (loading && typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  }

  function showSuccess() {
    const form = document.getElementById('enrollmentForm');
    const successScreen = document.getElementById('successScreen');
    if (form) form.style.display = 'none';
    if (successScreen) {
      successScreen.style.display = 'block';
      if (typeof lucide !== 'undefined') lucide.createIcons();
    }
    successScreen?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  async function simulateSubmission(data) {
    await new Promise(r => setTimeout(r, 1200));
    console.log('Demo submission data:', data);
  }

  async function submitViaFormEncoded(data) {
    const params = new URLSearchParams();
    Object.keys(data).forEach(key => {
      params.append(key, data[key] || '');
    });

    await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params.toString(),
    });
  }
})();
