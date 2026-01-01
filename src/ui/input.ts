interface InputProps {
  id: string;
  placeholder: string;
  error: string;
}

function createInput({ id, placeholder, error }: InputProps): HTMLInputElement {
  const input = document.createElement('input');

  input.type = 'text';
  input.id = id;
  input.placeholder = placeholder;
  input.required = true;

  input.oninvalid = function handleInvalid(ev: Event) {
    const target = ev.currentTarget as HTMLInputElement;
    target.setCustomValidity(error);
  };

  input.oninput = function handleInput(ev: Event) {
    (ev.currentTarget as HTMLInputElement).setCustomValidity('');
  };
  return input;
}

export default createInput;
