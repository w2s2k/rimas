import React, { Component } from 'react';

class ShellBody extends Component {
  render() {
    return (
      <div>
        {React.cloneElement(this.props.children)}
      </div>
    );
  }
}

export default ShellBody;
