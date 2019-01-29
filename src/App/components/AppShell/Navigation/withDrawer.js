import React from 'react';
import { connect } from 'react-redux';
import { compose } from 'recompose';

const withDrawer = Component => {
  class withDrawer extends React.Component {


    render() {
      return <Component {...this.props} />;
    }
  }

  const mapDispatchToProps = dispatch => ({
    toggleDrawer: () =>
      dispatch({ type: 'TOGGLE_DRAWER'}),
  });

  return compose(
    connect(
      null,
      mapDispatchToProps,
    ),
  )(withDrawer);
};

export default withDrawer;
