import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import ShellBottomNavigation from './ShellBottomNavigation'
import ShellDrawer from './ShellDrawer'

const styles = {

};

class ShellNavigation extends React.Component {

  navClick = (event, value) => {
    const { history, routes } = this.props;
    history.push(routes[value].path);
  };

  render() {
    const { classes, routes, type,history } = this.props;
    const routeIndex = routes.findIndex(route => route.path === history.location.pathname);
    
    if(routeIndex>=0){
      switch(type) {
          case 'btnav':
            return <ShellBottomNavigation
            value={routeIndex}
            navClick={this.navClick}
            classes={classes}
            routes={ routes }
          />
          case 'lfdrawer':
            return <ShellDrawer 
            routes={ routes }
            value={routeIndex}
            history={history}
            navClick={this.navClick}
          /> 
          
        default :
      }
    }
    
    return (<span></span>)
  }
}

ShellNavigation.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default withStyles(styles)(ShellNavigation);