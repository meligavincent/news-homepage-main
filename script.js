'use strict';

const openButton = document.querySelector('[data-menu-open]');
const closeButton = document.querySelector('[data-menu-close]');
const mobileMenu = document.querySelector('#mobile-menu');
const desktopMediaQuery = window.matchMedia('(min-width: 48rem)');
const supportsDialog = typeof HTMLDialogElement === 'function' && Boolean(mobileMenu?.showModal);

const focusableSelector = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

let elementFocusedBeforeMenuOpened = null;

function getFocusableElements(container) {
  return Array.from(container.querySelectorAll(focusableSelector)).filter((element) => {
    return element.offsetParent !== null || element === document.activeElement;
  });
}

function openMenu() {
  if (!mobileMenu || mobileMenu.open) return;

  elementFocusedBeforeMenuOpened = document.activeElement;

  if (supportsDialog) {
    mobileMenu.showModal();
  } else {
    mobileMenu.setAttribute('open', '');
  }

  document.body.classList.add('menu-is-open');
  openButton?.setAttribute('aria-expanded', 'true');

  closeButton?.focus({ preventScroll: true });
}

function closeMenu() {
  if (!mobileMenu || !mobileMenu.open) return;

  if (supportsDialog) {
    mobileMenu.close();
    return;
  }

  mobileMenu.removeAttribute('open');
  restoreOpenButtonState();
}

function restoreOpenButtonState() {
  document.body.classList.remove('menu-is-open');
  openButton?.setAttribute('aria-expanded', 'false');

  if (elementFocusedBeforeMenuOpened instanceof HTMLElement) {
    elementFocusedBeforeMenuOpened.focus({ preventScroll: true });
  }

  elementFocusedBeforeMenuOpened = null;
}

function keepFocusInsideMenu(event) {
  if (event.key !== 'Tab' || !mobileMenu?.open) return;

  const focusableElements = getFocusableElements(mobileMenu);
  const firstFocusableElement = focusableElements[0];
  const lastFocusableElement = focusableElements[focusableElements.length - 1];

  if (!firstFocusableElement || !lastFocusableElement) {
    event.preventDefault();
    return;
  }

  if (event.shiftKey && document.activeElement === firstFocusableElement) {
    event.preventDefault();
    lastFocusableElement.focus();
    return;
  }

  if (!event.shiftKey && document.activeElement === lastFocusableElement) {
    event.preventDefault();
    firstFocusableElement.focus();
  }
}

function watchDesktopBreakpoint(handler) {
  if (typeof desktopMediaQuery.addEventListener === 'function') {
    desktopMediaQuery.addEventListener('change', handler);
    return;
  }

  desktopMediaQuery.addListener(handler);
}

openButton?.addEventListener('click', openMenu);
closeButton?.addEventListener('click', closeMenu);

mobileMenu?.addEventListener('close', restoreOpenButtonState);
mobileMenu?.addEventListener('keydown', keepFocusInsideMenu);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobileMenu?.open) {
    closeMenu();
  }
});

mobileMenu?.addEventListener('click', (event) => {
  if (event.target === mobileMenu) {
    closeMenu();
  }
});

mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

watchDesktopBreakpoint((event) => {
  if (event.matches) {
    closeMenu();
  }
});
