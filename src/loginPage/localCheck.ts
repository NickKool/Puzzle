import { state, type User } from '../state/state';

function localCheck(): void {
  const userJSON = localStorage.getItem('user');
  if (userJSON) {
    state.loggedIn = true;
    state.user = JSON.parse(userJSON) as User;
  }
}

export default localCheck;
