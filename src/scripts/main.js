'use strict';

const inputs = document.querySelectorAll('form input');
const parentContainer = document.querySelectorAll('.field');

for (let i = 0; i < inputs.length; i++) {
  const label = document.createElement('label');

  label.className = 'field-label';
  label.textContent = inputs[i].name;
  label.htmlFor = inputs[i].id;

  inputs[i].placeholder =
    inputs[i].name[0].toUpperCase() + inputs[i].name.slice(1);
  parentContainer[i].append(label);
}
