import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import BottomNavigation from '@material-ui/core/BottomNavigation';
import BottomNavigationAction from '@material-ui/core/BottomNavigationAction';

const styles = {
  root: {
    width: "100%",
    position: "fixed",
    bottom: 0,
    left: 0,
    right: 0,
    height: '50px',
    zIndex: '2000',
    backgroundColor:'white',
    boxShadow: '0px 2px 9px #888'
  }
};

class ShellBottomNavigation extends React.Component {
 
  render() {
    const { classes, value, navClick, routes } = this.props;
    return (
      <BottomNavigation
        value={value}
        onChange={navClick}
        showLabels
        color={'primary'}
        className={classes.root}
      >
      {routes.map((route,index) => 
          <BottomNavigationAction color={'secondary'} key={index}icon={<route.Icon style={{ fontSize: 25 }} />} />
      )}
      </BottomNavigation>
    );
  }
}

ShellBottomNavigation.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default withStyles(styles)(ShellBottomNavigation);