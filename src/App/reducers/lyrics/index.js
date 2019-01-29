import data from './data.json'

const INITIAL_STATE = data || [];

function lyricsReducer(state = INITIAL_STATE, action) {
    switch (action.type) {
        default:
            return state;
    }
}
  
export default lyricsReducer;
  