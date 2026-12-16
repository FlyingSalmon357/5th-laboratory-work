(() => {
  'use strict';

  /* Мобильное меню: переключение, закрытие по ссылке и Escape. */
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#navigation');
  const mobileLayout = window.matchMedia('(max-width: 820px)');

  function setMenu(open, restoreFocus = false) {
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    navigation.classList.toggle('is-open', open);
    if (restoreFocus) menuButton.focus();
  }

  menuButton.addEventListener('click', () => {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });

  navigation.addEventListener('click', event => {
    if (event.target.closest('a') && mobileLayout.matches) setMenu(false);
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenu(false, true);
    }
  });

  document.addEventListener('click', event => {
    if (!event.target.closest('.header') && menuButton.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
    }
  });

  function resetMenu() {
    const focusWillBeHidden = mobileLayout.matches && navigation.contains(document.activeElement);
    setMenu(false, focusWillBeHidden);
  }

  if (mobileLayout.addEventListener) {
    mobileLayout.addEventListener('change', resetMenu);
  } else {
    mobileLayout.addListener(resetMenu);
  }

  /* Без JavaScript ответы доступны; после инициализации включается аккордеон. */
  const questions = Array.from(document.querySelectorAll('.faq-question'));

  function setAnswer(button, open) {
    button.setAttribute('aria-expanded', String(open));
    document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
  }

  questions.forEach(button => {
    setAnswer(button, false);
    button.addEventListener('click', () => {
      const shouldOpen = button.getAttribute('aria-expanded') !== 'true';
      questions.forEach(question => {
        setAnswer(question, question === button && shouldOpen);
      });
    });
  });
})();
