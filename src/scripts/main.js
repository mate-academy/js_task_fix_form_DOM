'use strict';

const inputs = document.querySelectorAll('form input');

function formatLabel(myName) {
  const withSpaces = myName.replace(/([A-Z])/g, ' $1');

  return withSpaces[0].toUpperCase() + withSpaces.slice(1);
}

inputs.forEach((input) => {
  const label = document.createElement('label');
  const labelText = formatLabel(input.name);

  label.classList.add('field-label');
  label.htmlFor = input.id;
  label.textContent = labelText;
  input.placeholder = labelText;

  input.parentElement.append(label);
});
