import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import Typography from '@material-ui/core/Typography';
import LinearProgress from '@material-ui/core/LinearProgress';
import Paper from "@material-ui/core/Paper";
import { Avatar } from '../'

const styles = theme=>({
      root: {
        flexGrow: 1,
      },
      main: {
        width: "auto",
        display: "block", // Fix IE 11 issue.
        paddingTop:theme.spacing.unit * 3,
        marginLeft: theme.spacing.unit * 3,
        marginRight: theme.spacing.unit * 3,
        [theme.breakpoints.up(400 + theme.spacing.unit * 3 * 2)]: {
          width: 400,
          marginLeft: "auto",
          marginRight: "auto"
        },
      },
      linearColorPrimary: {
        backgroundColor: '#D8D8D8',
      },
      linearBarColorPrimary: {
        backgroundColor: theme.palette.secondary.main,
      },    
      paper: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: `${theme.spacing.unit * 5}px ${theme.spacing.unit * 3}px ${theme
          .spacing.unit * 3}px`
      },
      title:{
        textAlign: 'center',
        fontWeight:'bold'
      },
      message:{
        textAlign: 'justify',
      }
});

class SucessAuth extends Component {
    
    constructor(props) {
        super(props);
        this.state = {
          timer:null,
          completed:0
        };
    }
    
    componentDidMount() {
        this.setState({
            timer: setInterval((this.progress), 150)
        })
    }

    
    componentWillUnmount() {
        clearInterval(this.state.timer);
    }

    progress = () =>{
        const { completed } = this.state;
        
        if (completed === 100) {
            this.setState({completed:0},()=>this.props.redirect()) 
        } else {
            const diff = Math.random() * 10;
            this.setState({completed:Math.min(completed + diff, 100)}) 
        }

        
    }

    render() {
        const { classes,user } = this.props;
        const { completed } = this.state;
        return (
            <div className={classes.main}>
                <Paper className={classes.paper}>
                
                    <Typography variant="h5" color={'primary'} className={classes.title} gutterBottom>Welcome to Nha Kaderno Di Rimas</Typography>
                    <Avatar name={user.name}/>
                </Paper>
                <div className={classes.root}>
                    <LinearProgress 
                        variant="determinate"
                        value={completed} 
                        classes={{
                            colorPrimary: classes.linearColorPrimary,
                            barColorPrimary: classes.linearBarColorPrimary
                        }} 
                    />
                </div>
            </div>
        );
    }
}

SucessAuth.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default withStyles(styles)(SucessAuth);
