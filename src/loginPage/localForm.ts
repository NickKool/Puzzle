import { state, type User } from '../state/state';

function localForm(name: string, surname: string): void {
  const user: User = { name, surname };
  localStorage.setItem('user', JSON.stringify(user));
  state.loggedIn = true;
  state.user = user;
}

export default localForm;
