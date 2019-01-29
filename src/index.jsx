import React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'react-redux';

import './index.css';
import App from './App';
import store from './App/store';
import * as serviceWorker from './serviceWorker';
import Firebase, { FirebaseContext } from './App/Firebase';

const config = {
    apiKey: "AIzaSyBJnDV2-UYWBTFRF9ZzsDsjsB2BBmRWCCs",
    authDomain: "rimas-96d229bc46e1449e82f623bf.firebaseapp.com",
    databaseURL: "https://rimas-96d229bc46e1449e82f623bf.firebaseio.com",
    projectId: "rimas-96d229bc46e1449e82f623bf",
    storageBucket: "rimas-96d229bc46e1449e82f623bf.appspot.com",
    messagingSenderId: "1095285322977"
};

ReactDOM.render(
    <Provider store={store}>
        <FirebaseContext.Provider value={new Firebase(config)}>
            <App />
        </FirebaseContext.Provider>
    </Provider>,
    document.getElementById('root')
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: http://bit.ly/CRA-PWA
serviceWorker.register();
