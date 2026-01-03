export type Logo = {
  id: string;
  label: string;
  placeholder: string;
  required: boolean;
  pattern: string;
  title: string;
  minLength: number;
};
type LogoForm = {
  name: Logo;
  surname: Logo;
};

const dataForm: LogoForm = {
  name: {
    id: 'logo-name',
    label: 'Name',
    placeholder: 'Name',
    required: true,
    pattern: '^[A-Z][a-zA-Z\\-]*$',
    title:
      'Invalid format. Use only Latin characters and hyphens, starting with a capital letter (e.g., John-Smith).',
    minLength: 3,
  },
  surname: {
    id: 'logo-surname',
    label: 'Surname',
    placeholder: 'Surname',
    required: true,
    pattern: '^[A-Z][a-zA-Z\\-]*$',
    title:
      'Invalid format. Use only Latin characters and hyphens, starting with a capital letter (e.g., John-Smith).',
    minLength: 4,
  },
};

export default dataForm;
