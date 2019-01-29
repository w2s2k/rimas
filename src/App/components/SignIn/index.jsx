import React from "react";
import PropTypes from "prop-types";
import { withStyles } from "@material-ui/core/styles";
import CssBaseline from "@material-ui/core/CssBaseline";
import Paper from "@material-ui/core/Paper";
import Logo from'../../static/img/logo.png';
import { Footer } from '../'
import styles from './styles'
import { app } from '../../constants'
import SignInForm from './SignInForm'
import SucessAuth from './SucessAuth'
import SnackBar from '../SnackBar'


const ERROR_CODE_ACCOUNT_EXISTS =
  'auth/account-exists-with-different-credential';

const ERROR_MSG_ACCOUNT_EXISTS = `
  An account with an E-Mail address to
  this social account already exists. Try to login from
  this account instead and associate your social accounts on
  your personal account page.
`;

class Login extends React.Component {

  constructor(props) {
    super(props);

    this.state = {
      form: {
        loading:false,
      },
      facebook: {
        loading:false,
      }
    };
  }

  doSignInForm = (email,password) => {
    const { form } = this.state;

    this.setState({
      form: {
        ...form,
      loading:true
      }
    })

    this.props.firebase
      .doSignInWithEmailAndPassword(email, password)
      .then()
      .catch(error => {
        console.log({error})
        this.setState({
          form: {
            ...form,
          loading:false,
          },
          error
        })
      });
  }

  handleCloseError = ()=> this.setState({error: null})

  redirect = ()=>{
    const { history } = this.props;
    history.push('/');
  }

  doSigninFacebook =()=>{

    const { facebook } = this.state;

    this.setState({
      facebook: {
        ...facebook,
      loading:true
      }
    })

    this.props.firebase
      .doSignInWithFacebook()
      .then(socialAuthUser => {
        // Create a user in your Firebase Realtime Database too
        return this.props.firebase.user(socialAuthUser.user.uid).set({
          username: socialAuthUser.additionalUserInfo.profile.name,
          email: socialAuthUser.additionalUserInfo.profile.email,
          displayName:socialAuthUser.user.displayName,
          role: 'GUEST',
        });
      })
      .then(() => {
        this.setState({ error: null });
        this.redirect();
      })
      .catch(error => {
        if (error.code === ERROR_CODE_ACCOUNT_EXISTS) {
          error.message = ERROR_MSG_ACCOUNT_EXISTS;
        }

        this.setState({
          facebook: {
            ...facebook,
          loading:false,
          },
          error
        })
      });
  }

  render() {
    const { classes, authUser } = this.props;
    const { form,error } = this.state;
    window.firebase = this.props.firebase;
    return (
      <div>
        {
          !authUser ? (
            <main className={classes.main}>
              <CssBaseline />
              <Paper className={classes.paper}>
              <img className={classes.logo} src={Logo} alt="logo"/> 
              <SignInForm signIn={this.doSignInForm} loading={form.loading}/>
              <SnackBar variant={'error'} open={!!error} handleClose={this.handleCloseError} message={!!error ? error.message : ''} />
              </Paper>
            </main>
          ) : (
            <SucessAuth redirect={this.redirect} user={{name:authUser.displayName}}/>
          )
        }
        
      <Footer appName={app.name} appVersion={app.version} />
      </div>
    );
  }
}

Login.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(styles)(Login);
