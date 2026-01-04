import dataForm from './dataform';
import createForm from './createForm';
import createButton from '../ui/button';
import checkFormButton from '../ui/check/checkFormButton';
import localForm from './localForm';

function logoForm(onSuccess: () => void): HTMLFormElement {
  const formLogo: HTMLFormElement = document.createElement('form');
  formLogo.classList.add('logo-form__form');

  const nameForm = createForm(dataForm.name);
  const surnameForm = createForm(dataForm.surname);

  const buttonSubmit = createButton('Login', 'submit');
  buttonSubmit.classList.add('logo-form__button');
  buttonSubmit.disabled = true;

  checkFormButton([nameForm.input, surnameForm.input], buttonSubmit);

  buttonSubmit.addEventListener('click', (e) => {
    e.preventDefault();
    localForm(nameForm.input.value, surnameForm.input.value);
    onSuccess();
  });
  buttonSubmit.addEventListener('mouseenter', () => {
    buttonSubmit.style.backgroundColor = '#60ff44ff';
  });
  buttonSubmit.addEventListener('mouseleave', () => {
    buttonSubmit.style.backgroundColor = '';
  });

  formLogo.append(
    nameForm.label,
    nameForm.input,
    nameForm.error,
    surnameForm.label,
    surnameForm.input,
    surnameForm.error,
    buttonSubmit,
  );

  return formLogo;
}

export default logoForm;
