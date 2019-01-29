import React, { Component } from 'react';
import { AppShell } from './components';
import { ROUTES } from './routes';
import './App.css'
import { withAuthentication } from './Session';
import { MuiThemeProvider } from '@material-ui/core/styles';
import theme from './theme'

class App extends Component {
  render() {
    return (
      <MuiThemeProvider theme={theme}>     
        <AppShell  
          /* Route Item {title,path,icon} */
          routes={ROUTES}
          /* Navigation types in ('btnav',lfdrawer') */
          navtype= {'lfdrawer'}
        />
      </MuiThemeProvider>
    );
  }
}

export default withAuthentication(App);
