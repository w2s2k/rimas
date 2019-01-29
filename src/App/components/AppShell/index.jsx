import React, { Component } from 'react';
import {HashRouter as Router, Route } from 'react-router-dom';
import Navigation from './Navigation';
import ShellBody from './ShellBody';

class AppShell extends Component {
    
  render() {
    const { routes, navtype } = this.props
    return (
      <Router>
        <div>
        {/**
          *  Navigation types in ('btnav',lfdrawer')
          *  Navigation can access route history via props, to siwtch between routes path
          */}
        <Route render={({ history }) => ( <Navigation history= {history} value={0} routes={routes.filter(route=>route.isNav)} type={navtype} /> )} />
        <ShellBody>
          <div>
            {routes.map((route,index) => 
                <Route key={ index } exact={ route.path === '/' ? true : false } path={route.path} component={route.Component}/>
            )}
          </div>
        </ShellBody>
        </div>
      </Router>
    );
  }
}

export default AppShell;
