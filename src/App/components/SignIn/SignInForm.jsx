import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import Button from "@material-ui/core/Button";
import FormControl from "@material-ui/core/FormControl";
import TextField from "@material-ui/core/TextField";
import CircularProgress from '@material-ui/core/CircularProgress';
const styles = theme =>({
  submit:{
    marginTop: theme.spacing.unit,
  },
  buttonProgress: {
    color: theme.palette.primary,
    marginLeft:theme.spacing.unit * 1
  },
  formControl:{
    marginBottom:10
  }
});

const INITIAL_STATE = {
  email: {
    value:'',
    error:'',
    autoFocus:false,
    valid:false,
    validator:(value)=>value.match(/^([\w.%+-]+)@([\w-]+\.)+([\w]{2,})$/i) ? '' : 'Enter a valid email format'
  },
  password: {
    value:'',
    error:'',
    autoFocus:false,
    valid:false,
    validator:(value)=>value.length >= 6 ? '': 'Enter a minimum of 6 characters'
  }
}

class SignInForm extends Component {

  constructor(props) {
    super(props);

    this.state = {...INITIAL_STATE};
  }

  onChange = event => {
    const {name, value} = event.target;
    this.setState({
       [name]: {...this.state[name],value:value}
    },
    ()=>this.validateForm([{name, value}])
    );
    
  };

  onSubmit = event => {
    event.preventDefault();
    const { email, password } = this.state;
    this.validateForm([{...email,name:'email'},{...password,name:'password'}])
    if(email.valid && password.valid){
        this.props.signIn(email.value,password.value)
        this.setState({...INITIAL_STATE,email})
    }
  };

  validateForm = targets =>{
    targets.forEach(target=>{
      const {name, value} = target;
      const validation = this.state[name].validator(value);

      this.setState({ [name]: {...this.state[name],error:validation,valid:validation === "" ? true:false} });
    })
  
  }
 
  

  render() {
    const { classes, loading } = this.props;
    const { email, password } = this.state;
    return (
      <form className={classes.form}>
            <FormControl
              className={classes.formControl}
              margin="none"
              required
              fullWidth
              variant="outlined"
            >
              <TextField
                error={email.error !== ""}
                helperText={email.error}
                id="outlined-email-input"
                label="Email Address"
                className={classes.textField}
                type="email"
                name="email"
                autoComplete={"off"}
                margin="none"
                variant="outlined"
                onChange={this.onChange}
                value={email.value}
                disabled={loading}
                autoFocus={email.autoFocus}
              />
            </FormControl>
            <FormControl className={classes.formControl}
              margin="none" required fullWidth>
              <TextField
                error={password.error !== ''}
                helperText={password.error}
                id="outlined-password-input"
                label="Password"
                className={classes.textField}
                type="password"
                name="password"
                autoComplete="current-password"
                margin="none"
                variant="outlined"
                onChange={this.onChange}
                value={password.value}
                autoFocus={password.autoFocus}
                disabled={loading}
              />
            </FormControl>
            <Button
              type="submit"
              fullWidth
              size="large"
              variant="contained"
              color="primary"
              onClick={this.onSubmit}
              disabled={loading}
              className={classes.submit}
            >
              {!loading ? 'Log in' : <CircularProgress size={25} className={classes.buttonProgress} />}
            </Button>
            
          </form>
    );
  }
}

SignInForm.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default withStyles(styles)(SignInForm);
