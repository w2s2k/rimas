import { compose } from 'recompose';
import { connect } from 'react-redux';
import PersonAdd from '@material-ui/icons/PersonAdd';
import DashboardIcon from '@material-ui/icons/Dashboard';
import { SignIn, Dashboard  } from '../components'
import { withAuthentication, withAuthorization } from '../Session';
import { withFirebase } from '../Firebase';
import withDrawer from '../components/AppShell/Navigation/withDrawer'


const SIGN_IN = {
    title:'Sign IN',
    path:'/signin',
    Icon: PersonAdd,
    Component: compose(
        withAuthentication,
        withFirebase,
        connect(
            state => ({
                authUser: state.session.authUser,
            })
        ),
    )(SignIn),
    isNav: false
}

const DASHBOARD = {
    title:'Dashboard',
    path:'/',
    Icon: DashboardIcon,
    Component: compose(
        withAuthorization(authUser => !!authUser),
        withAuthentication,
        withDrawer,
        connect(
            state => ({
                authUser: state.session.authUser,
                lyrics: state.lyrics
            })
        ),
    )(Dashboard),
    isNav: true
}


const ROUTES = [
    SIGN_IN,
    DASHBOARD
]

export {
    ROUTES
}
