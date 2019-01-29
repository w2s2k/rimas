import React from 'react';
import PropTypes from 'prop-types';
import { compose } from 'recompose';
import { connect } from 'react-redux';
import { withStyles } from '@material-ui/core/styles';
import SwipeableDrawer from '@material-ui/core/SwipeableDrawer';
import List from '@material-ui/core/List';
import Divider from '@material-ui/core/Divider';
import ListItem from '@material-ui/core/ListItem';
import ListItemIcon from '@material-ui/core/ListItemIcon';
import ListItemText from '@material-ui/core/ListItemText';
import withDrawer from './withDrawer'
const styles = theme => ({
  button: {
    margin: theme.spacing.unit,
    position: 'fixed',
    top: '0',
    zIndex: '200',
  },
  extendedIcon: {
    marginRight: theme.spacing.unit,
  },
  list: {
    width: 250,
  },
  fullList: {
    width: 'auto',
  },
});

class ShellDrawer extends React.Component {
  
  onClick =(route) => () => {
    
    this.props.history.push(route.path);
  }



  render() {
    const { classes, routes, open } = this.props;
    const sideList = (
      <div className={classes.list}>
        <List>
          {routes.map((route, index) => (
            <ListItem button key={index} onClick={this.onClick(route)} >
              <ListItemIcon><route.Icon /></ListItemIcon>
              <ListItemText primary={route.title} />
            </ListItem>
          ))}
        </List>
        <Divider />
      </div>
    );

    return (
      <div>
        <SwipeableDrawer
          open={open}
          onClose={this.props.toggleDrawer}
          onOpen={this.props.toggleDrawer}
        >
          <div
            tabIndex={0}
            role="button"
            onClick={this.props.toggleDrawer}
            onKeyDown={this.props.toggleDrawer}
          >
            {sideList}
          </div>
        </SwipeableDrawer>
      </div>
    );
  }
}

ShellDrawer.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default compose(
  withStyles(styles),
  withDrawer,
  connect (
      state => ({
        open: state.appshel.isDrawerOpen,
  })))(ShellDrawer);