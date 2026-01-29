export type User = {
  name: string;
  surname: string;
};

export type State = {
  loggedIn: boolean;
  user: User | null;
};

export const state: State = {
  loggedIn: false,
  user: null,
};
