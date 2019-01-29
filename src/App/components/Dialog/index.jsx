import React from 'react';
import PropTypes from 'prop-types';
import Button from '@material-ui/core/Button';
import Dialog from '@material-ui/core/Dialog';
import DialogActions from '@material-ui/core/DialogActions';
import DialogTitle from '@material-ui/core/DialogTitle';
import withMobileDialog from '@material-ui/core/withMobileDialog';
import {isMobile} from 'react-device-detect';

function ResponsiveDialog(props) {
  const { open, title, actions } = props;

  return (
    <div>
      <Dialog
        open={open}
        fullScreen={isMobile}
        style={{zIndex: 3000}}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">{title}</DialogTitle>
        
        <DialogActions>
            {actions.map((action,key)=>(
                <Button  key={key} color="primary" onClick={action.trigger}>
                {action.name}
                </Button>
            ))}
        </DialogActions>
      </Dialog>
    </div>
  );
}

ResponsiveDialog.propTypes = {
  fullScreen: PropTypes.bool.isRequired,
};

export default withMobileDialog()(ResponsiveDialog);