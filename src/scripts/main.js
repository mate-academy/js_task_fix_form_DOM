'use strict';

const inputs = [...document.querySelectorAll('form input')];

inputs.forEach((input) => {
  const lable = document.createElement('label');

  lable.className = 'field-label';
  lable.htmlFor = input.id;
  lable.textContent = input.name;

  const placeholder = input.name.charAt(0).toUpperCase() + input.name.slice(1);

  input.placeholder = placeholder;
  input.parentElement.append(lable);
});
