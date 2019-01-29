import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import Avatar from '@material-ui/core/Avatar';

const styles = theme =>({
  avatar: {
    width: theme.spacing.unit * 4,
    height: theme.spacing.unit * 4,
  }
});

function ImageAvatars(props) {
  const { classes,name,img } = props;
  return (
    <Avatar className={classes.avatar} src={img ? img :`https://ui-avatars.com/api/?name=${encodeURI(name?name:'')}&background=ffcf33&color=000`} />   
  );
}

ImageAvatars.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default withStyles(styles)(ImageAvatars);