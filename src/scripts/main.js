'use strict';

const form = [...document.querySelectorAll('form')];

const input = form.flatMap((el) => {
  return [...el.querySelectorAll('input')];
});

input.forEach((el) => {
  const label = document.createElement('label');

  el.before(label);
  label.setAttribute('class', 'field-label');

  const idName = el.getAttribute('id');

  label.setAttribute('for', idName);

  const inputName = el.getAttribute('name');

  label.textContent = inputName;

  const placeholderName =
    inputName[0].toUpperCase() + inputName.slice(1).toLowerCase();

  el.setAttribute('placeholder', placeholderName);
});
