import createInput from '../ui/input';
import createLabel from '../ui/label';
import createButton from '../ui/button';

function logoForm(): HTMLFormElement {
  const formLogo: HTMLFormElement = document.createElement('form');
  formLogo.classList.add('logo-form__form');

  const labelName = createLabel('Name: ', 'logo-name');
  const inputName = createInput({
    id: 'logo-name',
    placeholder: 'Name',
    error: 'Please enter your name.',
  });

  const labelSurname = createLabel('Surname: ', 'logo-surname');
  const inputSurname = createInput({
    id: 'logo-surname',
    placeholder: 'Surname',
    error: 'Please enter your surname.',
  });

  const buttonSubmit = createButton('Login', 'submit');
  buttonSubmit.classList.add('logo-form__button');
  buttonSubmit.disabled = true;

  function checkForm(): void {
    const isNameValid = inputName.value.trim() !== '';
    const isSurnameValid = inputSurname.value.trim() !== '';
    buttonSubmit.disabled = !(isNameValid && isSurnameValid);
  }

  inputName.addEventListener('input', checkForm);
  inputSurname.addEventListener('input', checkForm);

  formLogo.append(labelName, inputName, labelSurname, inputSurname, buttonSubmit);

  return formLogo;
}

export default logoForm;
