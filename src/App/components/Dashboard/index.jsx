import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import Fab from '@material-ui/core/Fab';
import AddIcon from '@material-ui/icons/Add';
import Tooltip from '@material-ui/core/Tooltip';
import MenuIcon from '@material-ui/icons/Menu';
import {AppBar, GridList, Cards} from '../';
const styles = theme =>({
  fab: {
    position: 'fixed',
    bottom: theme.spacing.unit * 2,
    right: theme.spacing.unit * 2,
  },
});

class Dashboard extends Component {
  
  state ={
    navAction:{
      onClick:()=>{this.props.toggleDrawer()},
      icon: <MenuIcon />
    }
  }

  render() {
    const { classes,authUser,firebase,lyrics } = this.props;
    const { navAction } = this.state;

    return (
      <div className={classes.root}>
        <AppBar title={'Dashboard'} signOut={firebase.doSignOut} authUser={authUser} action={navAction}/>
        <GridList>
          {lyrics && lyrics.map((lyric,key)=>(
            <Cards.SimpleCard key={key} data={{
              title:lyric.title,
              subheader:"last update - 17 January, 2019",
              onClick:(trigger,index)=>()=>{console.log(trigger,lyrics[index])}
            }}
            />
          ))
          }
        </GridList>
        <Tooltip title="Add New Item" aria-label="Add">
            <Fab className={classes.fab} color={'primary'}>
                  <AddIcon />
            </Fab>
        </Tooltip>
      </div>
    );
  }
}

Dashboard.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default withStyles(styles)(Dashboard);
