interface InputProps {
  id: string;
  placeholder: string;
  required: boolean;
  pattern: string;
  title: string;
  minLength: number;
}

function createInput({
  id,
  placeholder,
  required,
  pattern,
  title,
  minLength,
}: InputProps): HTMLInputElement {
  const input = document.createElement('input');

  input.type = 'text';
  input.id = id;
  input.placeholder = placeholder;
  input.required = required;
  input.pattern = pattern;
  input.title = title;
  input.minLength = minLength;

  return input;
}

export default createInput;
