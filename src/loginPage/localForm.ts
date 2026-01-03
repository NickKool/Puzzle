import { state, type User } from '../state/state';

function localForm(name: string, surname: string): void {
  const user: User = { name, surname };
  localStorage.setItem('name', JSON.stringify(user.name));
  localStorage.setItem('surname', JSON.stringify(user.surname));
  state.loggedIn = true;
  state.user = user;
}

export default localForm;
