import React from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import Grid from '@material-ui/core/Grid';
const styles = theme => ({
  root: {
    flexGrow: 1,
    padding:20,
  }
});


function NestedGrid(props) {
  const { classes, spacing=24, xs=12, sm=3, children} = props;

  return (
    <div className={classes.root}>
      <Grid container spacing={spacing}>
      {
        children && children.map((item,key)=>(
          <Grid key={key} item xs={xs} sm={sm}>
            {item}
          </Grid>
        ))
      }
        
      </Grid>
    </div>
  );
}

NestedGrid.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default withStyles(styles)(NestedGrid);