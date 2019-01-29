import React from 'react';
import PropTypes from 'prop-types';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import Typography from '@material-ui/core/Typography';
import Tooltip from '@material-ui/core/Tooltip';
import MenuItem from '@material-ui/core/MenuItem';
import Menu from '@material-ui/core/Menu';
import { withStyles } from '@material-ui/core/styles';
import SearchIcon from '@material-ui/icons/Search';
import FilterListIcon from '@material-ui/icons/FilterList';
import { Button, Dialog, Avatar } from '../'
import styles from './styles';
import { scrollStatus, onScroll, addBoxShaddow, offScroll,removeBoxShaddow } from '../../utils'


class PrimarySearchAppBar extends React.Component {
  state = {
    anchorEl: null,
    isDialogOpen:false
  };

  componentDidMount() {

    const headerScroll = () =>{
      const status =scrollStatus();
      if(status === 0){
        removeBoxShaddow('header');
      }else if(status === 1){
        addBoxShaddow('header');
      }else{
        addBoxShaddow('header');
      }
    }
    headerScroll();
    onScroll(()=>{
      headerScroll();
    })
  }

componentWillUnmount() {
    offScroll();
}

  toggleDialog = ()=>{
    this.setState({...this.state,anchorEl:null,isDialogOpen:!this.state.isDialogOpen})
  }

  logoutActions = ()=>{
    return [{
        name:'Cancel',
        trigger:this.toggleDialog
      },{
        name:'Confirm',
        trigger:()=>{
          this.props.signOut()
        }
      },
    ]
  }

  handleMenu = event => {
    this.setState({ anchorEl: event.currentTarget });
  };

  handleClose = () => {
    this.setState({ anchorEl: null });
  };
  render() {
    const { classes, title, action, authUser } = this.props;
    const { anchorEl,isDialogOpen } = this.state;
    const open = Boolean(anchorEl);

    return (
      <div className={classes.root}>
        <AppBar color='default' className={classes.appBar}>
          <Toolbar>
            {action &&
              <Button type={'icon'} onClick={action.onClick} className={classes.menuButton} color="default" >
                {action.icon}
              </Button>
            }
            {title && 
              <Typography variant="h6" color="default" className={classes.title}>
                {title}
              </Typography>
            }
            <div className={classes.grow} />
            <div className={classes.sectionDesktop}>
              <Tooltip title="Search Items" aria-label="Search">
                <Button type={'icon'} onClick={()=>{}} className={classes.actionButton} color="default" >
                    <SearchIcon />
                </Button>
              </Tooltip>
              <Tooltip title="Filters" aria-label="Filter">
                <Button type={'icon'} onClick={()=>{}} className={classes.actionButton} color="default" >
                  <FilterListIcon />
                </Button>
              </Tooltip>
              <Tooltip title="Accpunt" aria-label="Accpunt">
                <Button aria-owns={open ? 'menu-appbar' : undefined} aria-haspopup="true" type={'icon'} onClick={this.handleMenu} className={classes.actionButton} color="default" >
                  <Avatar img={authUser.providerData[0].photoURL}   name={authUser.displayName} />
                </Button>
              </Tooltip>
              <Menu
                id="menu-appbar"
                anchorEl={anchorEl}
                anchorOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                transformOrigin={{
                  vertical: 'top',
                  horizontal: 'right',
                }}
                open={open}
                onClose={this.handleClose}
              >
                <MenuItem onClick={this.toggleDialog}>Logout</MenuItem>
              </Menu>
            </div>
          </Toolbar>
        </AppBar>
        <Dialog open={ isDialogOpen } title='Your are loggin out' actions={ this.logoutActions() } />
      </div>
    );
  }
}

PrimarySearchAppBar.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default withStyles(styles)(PrimarySearchAppBar);