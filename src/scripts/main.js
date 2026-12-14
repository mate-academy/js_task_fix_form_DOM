'use strict';

// write code here

const inputElements = document.querySelectorAll('form input');

const makeFirstLetterBig = (str) =>
  str[0].toUpperCase() + str.slice(1).replace(/([A-Z])/g, ' $1');
const makeAllLettersBig = (str) => str.replace(/([A-Z])/g, ' $1').toUpperCase();

for (const input of inputElements) {
  input.placeholder = makeFirstLetterBig(input.name);

  const label = document.createElement('label');

  label.className = 'field-label';
  label.htmlFor = input.id;
  label.textContent = makeAllLettersBig(input.name);

  input.parentElement.prepend(label);
}
