const INITIAL_STATE = {
    isDrawerOpen: false,
  };
  
  const toggleDrawer = (state) => ({
    ...state,
    isDrawerOpen: ! state.isDrawerOpen,
  });
  
  function appShellReducer(state = INITIAL_STATE, action) {
    switch (action.type) {
      case 'TOGGLE_DRAWER': {
          const newState = {...state};
        return toggleDrawer({...newState});
      }
      default:
        return state;
    }
  }
  
  export default appShellReducer;
  