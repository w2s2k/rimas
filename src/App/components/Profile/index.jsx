import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import CssBaseline from "@material-ui/core/CssBaseline";
import Paper from "@material-ui/core/Paper";
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';

const styles = theme =>({
    root:{
      textAlign: 'center'
    },
    main:{
      paddingTop:theme.spacing.unit * 3,
    },
    paper:{
        height:'100%',
        width:'100%',
        position:'fixed',
        borderRadius:0
    },
    name:{
      paddingTop:theme.spacing.unit,
    }
})

class Profile extends Component {
  render() {
    const { classes, authUser } = this.props;
    return (
        <div>
            
            <div className={classes.root}>
            <CssBaseline />
            <Paper className={classes.paper}>
                <main  className={classes.main} >
                  <Grid container justify="center" alignItems="center">
                      <Typography variant="h6" className={classes.name} gutterBottom>{authUser.displayName}</Typography>
                  </Grid>
                </main>
            </Paper>
          </div>
        </div>
    );
  }
}

Profile.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default withStyles(styles)(Profile);
