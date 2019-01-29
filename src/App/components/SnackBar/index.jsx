import React, { Component } from 'react';
import PropTypes from 'prop-types';
import classNames from 'classnames';
import { withStyles } from '@material-ui/core/styles';
import CheckCircleIcon from '@material-ui/icons/CheckCircle';
import ErrorIcon from '@material-ui/icons/Error';
import InfoIcon from '@material-ui/icons/Info';
import WarningIcon from '@material-ui/icons/Warning';
import green from '@material-ui/core/colors/green';
import amber from '@material-ui/core/colors/amber';
import Snackbar from '@material-ui/core/Snackbar';

const variantIcon = {
    success: CheckCircleIcon,
    warning: WarningIcon,
    error: ErrorIcon,
    info: InfoIcon,
  };

const styles = theme => ({
    snackBar:{
        height: theme.spacing.unit * 6
    },
    success: {
        backgroundColor: green[600]
      },
      error: {
        backgroundColor: theme.palette.error.dark,
      },
      info: {
        backgroundColor: theme.palette.primary.dark
      },
      warning: {
        backgroundColor: amber[700]
      },
      icon: {
        fontSize: 20,
      },
      iconVariant: {
        opacity: 0.9,
        marginRight: theme.spacing.unit,
      },
      message: {
        display: 'flex',
        alignItems: 'center',
        textAlign:'justify'
      },
})

class SnackbarComponent extends Component {
    render() {
        const { classes, variant, open, handleClose, message, origin = { vertical: 'top', horizontal: 'center' } } = this.props;
        const Icon = variantIcon[variant];
        
        return (
            <Snackbar
                anchorOrigin={origin}
                open={open}
                onClose={handleClose}
                autoHideDuration={6000}
                className={classes.snackBar}
                ContentProps={{
                    'aria-describedby': 'message-id',
                    'className':classNames(classes[variant],classes.snackBar)
                    
                }}
                message={
                    <span id="client-snackbar" className={classes.message}>
                        <Icon className={classNames(classes.icon, classes.iconVariant)} />
                        <span>{message}</span>
                    </span>
                }
            />     
        )
    }
}

SnackbarComponent.propTypes = {
    classes: PropTypes.object.isRequired,
};

export default withStyles(styles)(SnackbarComponent);
    