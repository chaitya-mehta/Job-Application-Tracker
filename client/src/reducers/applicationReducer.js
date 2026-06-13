export const ACTIONS = {
  SET_ALL: 'SET_ALL',
  ADD: 'ADD',
  UPDATE: 'UPDATE',
  DELETE: 'DELETE',
};

export const initialState = {
  applications: [],
};

export function applicationReducer(state, action) {
  switch (action.type) {
    case ACTIONS.SET_ALL:
      return {
        ...state,
        applications: action.payload,
      };
    case ACTIONS.ADD:
      return {
        ...state,
        applications: [action.payload, ...state.applications],
      };
    case ACTIONS.UPDATE:
      return {
        ...state,
        applications: state.applications.map((app) =>
          app._id === action.payload._id ? action.payload : app
        ),
      };
    case ACTIONS.DELETE:
      return {
        ...state,
        applications: state.applications.filter((app) => app._id !== action.payload),
      };
    default:
      return state;
  }
}
