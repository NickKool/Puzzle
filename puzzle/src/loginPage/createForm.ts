import createInput from '../ui/input';
import createLabel from '../ui/label';
import inputValid from '../ui/error/inputValid';
import { type Logo } from './dataform';

function createForm(logo: Logo) {
  const label = createLabel(logo.label, logo.id);
  const input = createInput(logo);
  const error = inputValid(input);

  return {
    label,
    input,
    error,
  };
}

export default createForm;
