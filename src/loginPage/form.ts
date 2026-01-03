import createInput from '../ui/input';
import createLabel from '../ui/label';
import createButton from '../ui/button';
import checkFormButton from '../ui/check/checkFormButton';
import inputValid from '../ui/error/inputValid';

function logoForm(): HTMLFormElement {
  const formLogo: HTMLFormElement = document.createElement('form');
  formLogo.classList.add('logo-form__form');

  const labelName = createLabel('Name: ', 'logo-name');
  const inputName = createInput({
    id: 'logo-name',
    placeholder: 'Name',
    required: true,
    pattern: '^[A-Z][a-zA-Z\\-]*$',
    title:
      'Invalid format. Use only Latin characters and hyphens, starting with a capital letter (e.g., John-Smith).',
    minLength: 3,
  });

  const errorName = inputValid(inputName);

  const labelSurname = createLabel('Surname: ', 'logo-surname');
  const inputSurname = createInput({
    id: 'logo-surname',
    placeholder: 'Surname',
    required: true,
    pattern: '^[A-Z][a-zA-Z\\-]*$',
    title:
      'Invalid format. Use only Latin characters and hyphens, starting with a capital letter (e.g., John-Smith).',
    minLength: 4,
  });

  const errorSurname = inputValid(inputSurname);

  const buttonSubmit = createButton('Login', 'submit');
  buttonSubmit.classList.add('logo-form__button');
  buttonSubmit.disabled = true;

  checkFormButton([inputName, inputSurname], buttonSubmit);

  formLogo.append(
    labelName,
    inputName,
    errorName,
    labelSurname,
    inputSurname,
    errorSurname,
    buttonSubmit,
  );

  return formLogo;
}

export default logoForm;
