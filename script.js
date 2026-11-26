/**
 * Aurelia Multi-Speciality Hospital — Frontend Interactive Controller
 * Static Frontend Demo: Department Filtering, Doctor Search, Form Validation,
 * FAQ Accordion, Mobile Navigation, Scroll Spy & Back-to-Top.
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide icons
  if (window.lucide) {
    window.lucide.createIcons();
  }

  /* ========================================================================
     1. Mobile Navigation & Active Scroll Spy
     ======================================================================== */
  const mobileMenuToggle = document.getElementById('mobileMenuToggle');
  const mainNav = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.nav-link');
  const siteHeader = document.getElementById('siteHeader');

  if (mobileMenuToggle && mainNav) {
    mobileMenuToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      mobileMenuToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Header shadow & active nav link highlight on scroll
  const sections = document.querySelectorAll('section[id]');
  const backToTopBtn = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;

    // Header elevation
    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', scrollY > 30);
    }

    // Back-to-top visibility
    if (backToTopBtn) {
      backToTopBtn.classList.toggle('visible', scrollY > 450);
    }

    // Active section highlight
    sections.forEach((section) => {
      const top = section.offsetTop - 130;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollY >= top && scrollY < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  });

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ========================================================================
     2. Department Category Filtering
     ======================================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const deptCards = document.querySelectorAll('.dept-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selectedCategory = btn.getAttribute('data-filter');

      // Update active tab state
      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Filter department cards
      deptCards.forEach((card) => {
        const cardCategory = card.getAttribute('data-category');
        if (selectedCategory === 'all' || cardCategory === selectedCategory) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Quick-jump from a department card to pre-filter the Doctors section
  const deptLinks = document.querySelectorAll('.dept-link[data-dept-select]');
  const doctorDeptFilter = document.getElementById('doctorDeptFilter');
  const doctorSearchInput = document.getElementById('doctorSearchInput');

  deptLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const targetDept = link.getAttribute('data-dept-select');
      if (doctorDeptFilter) {
        doctorDeptFilter.value = targetDept;
        if (doctorSearchInput) doctorSearchInput.value = '';
        filterDoctors();
      }
    });
  });

  /* ========================================================================
     3. Doctor Live Search & Department Filter
     ======================================================================== */
  const doctorCards = document.querySelectorAll('.doctor-card');
  const noDoctorsFound = document.getElementById('noDoctorsFound');
  const resetDoctorSearchBtn = document.getElementById('resetDoctorSearch');

  function filterDoctors() {
    const query = (doctorSearchInput?.value || '').trim().toLowerCase();
    const dept = doctorDeptFilter?.value || 'all';
    let visibleCount = 0;

    doctorCards.forEach((card) => {
      const name = (card.getAttribute('data-name') || '').toLowerCase();
      const cardDept = card.getAttribute('data-dept') || '';
      const focus = (card.getAttribute('data-focus') || '').toLowerCase();

      const matchesText =
        !query ||
        name.includes(query) ||
        cardDept.toLowerCase().includes(query) ||
        focus.includes(query);
      const matchesDept = dept === 'all' || cardDept === dept;

      if (matchesText && matchesDept) {
        card.classList.remove('hidden');
        visibleCount++;
      } else {
        card.classList.add('hidden');
      }
    });

    if (noDoctorsFound) {
      noDoctorsFound.classList.toggle('hidden', visibleCount > 0);
    }
  }

  if (doctorSearchInput) {
    doctorSearchInput.addEventListener('input', filterDoctors);
  }
  if (doctorDeptFilter) {
    doctorDeptFilter.addEventListener('change', filterDoctors);
  }
  if (resetDoctorSearchBtn) {
    resetDoctorSearchBtn.addEventListener('click', () => {
      if (doctorSearchInput) doctorSearchInput.value = '';
      if (doctorDeptFilter) doctorDeptFilter.value = 'all';
      filterDoctors();
    });
  }

  // Pre-fill appointment inquiry form when clicking "Inquire Slot" on a doctor card
  const bookDocBtns = document.querySelectorAll('.book-doc-btn');
  const departmentSelect = document.getElementById('departmentSelect');
  const doctorSelect = document.getElementById('doctorSelect');
  const appointmentSection = document.getElementById('appointment');

  bookDocBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const docName = btn.getAttribute('data-doctor');
      const deptName = btn.getAttribute('data-department');

      if (departmentSelect && deptName) departmentSelect.value = deptName;
      if (doctorSelect && docName) doctorSelect.value = docName;

      if (appointmentSection) {
        appointmentSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ========================================================================
     4. Appointment Inquiry Form Validation (Client-Side Demo)
     ======================================================================== */
  const appointmentForm = document.getElementById('appointmentForm');
  const appointmentSuccess = document.getElementById('appointmentSuccess');
  const successSummaryText = document.getElementById('successSummaryText');
  const resetFormBtn = document.getElementById('resetFormBtn');
  const preferredDateInput = document.getElementById('preferredDate');

  // Restrict date picker minimum to today
  if (preferredDateInput) {
    const today = new Date().toISOString().split('T')[0];
    preferredDateInput.setAttribute('min', today);
  }

  function setFieldError(inputId, message) {
    const inputEl = document.getElementById(inputId);
    const errorEl = document.getElementById(`error-${inputId}`);
    if (inputEl) {
      inputEl.classList.toggle('invalid', Boolean(message));
    }
    if (errorEl) {
      errorEl.textContent = message;
    }
  }

  function validateAppointmentForm() {
    let isValid = true;

    const nameVal = document.getElementById('patientName').value.trim();
    const phoneVal = document.getElementById('patientPhone').value.trim();
    const emailVal = document.getElementById('patientEmail').value.trim();
    const dateVal = document.getElementById('preferredDate').value;
    const deptVal = document.getElementById('departmentSelect').value;
    const consentChecked = document.getElementById('consentCheck').checked;

    // Name check
    if (nameVal.length < 2) {
      setFieldError('patientName', 'Please enter the patient’s full name (at least 2 characters).');
      isValid = false;
    } else {
      setFieldError('patientName', '');
    }

    // Phone check (allows +, spaces, dashes, parentheses, min 7 digits)
    const digitsOnly = phoneVal.replace(/\D/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      setFieldError('patientPhone', 'Please enter a valid contact phone number (7–15 digits).');
      isValid = false;
    } else {
      setFieldError('patientPhone', '');
    }

    // Email check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailVal)) {
      setFieldError('patientEmail', 'Please enter a valid email address.');
      isValid = false;
    } else {
      setFieldError('patientEmail', '');
    }

    // Date check
    if (!dateVal) {
      setFieldError('preferredDate', 'Please select a preferred consultation date.');
      isValid = false;
    } else {
      setFieldError('preferredDate', '');
    }

    // Department check
    if (!deptVal) {
      setFieldError('departmentSelect', 'Please choose a medical department.');
      isValid = false;
    } else {
      setFieldError('departmentSelect', '');
    }

    // Demo acknowledgement check
    if (!consentChecked) {
      setFieldError('consentCheck', 'Please acknowledge the static frontend demo notice.');
      isValid = false;
    } else {
      setFieldError('consentCheck', '');
    }

    return isValid;
  }

  if (appointmentForm) {
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!validateAppointmentForm()) return;

      const nameVal = document.getElementById('patientName').value.trim();
      const deptVal = document.getElementById('departmentSelect').value;
      const docVal = document.getElementById('doctorSelect').value;
      const dateVal = document.getElementById('preferredDate').value;

      if (successSummaryText) {
        successSummaryText.textContent = `Thank you, ${nameVal}. Your inquiry for ${deptVal} (${docVal}) on ${dateVal} has been validated.`;
      }

      appointmentForm.classList.add('hidden');
      appointmentSuccess.classList.remove('hidden');
    });
  }

  if (resetFormBtn) {
    resetFormBtn.addEventListener('click', () => {
      appointmentForm.reset();
      appointmentSuccess.classList.add('hidden');
      appointmentForm.classList.remove('hidden');
    });
  }

  /* ========================================================================
     5. Patient Guide FAQ Accordion
     ======================================================================== */
  const accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach((item) => {
    const header = item.querySelector('.accordion-header');
    const body = item.querySelector('.accordion-body');

    header.addEventListener('click', () => {
      const isCurrentlyOpen = item.classList.contains('open');

      // Close all items
      accordionItems.forEach((other) => {
        other.classList.remove('open');
        other.querySelector('.accordion-header').setAttribute('aria-expanded', 'false');
        other.querySelector('.accordion-body').style.maxHeight = null;
      });

      // Open clicked item if it was closed
      if (!isCurrentlyOpen) {
        item.classList.add('open');
        header.setAttribute('aria-expanded', 'true');
        body.style.maxHeight = `${body.scrollHeight}px`;
      }
    });
  });

  /* ========================================================================
     6. Subtle Scroll-Reveal Animations
     ======================================================================== */
  const fadeElements = document.querySelectorAll('.fade-up');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    fadeElements.forEach((el) => observer.observe(el));
  } else {
    fadeElements.forEach((el) => el.classList.add('in-view'));
  }
});
