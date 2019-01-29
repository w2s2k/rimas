import React from 'react';
import PropTypes from 'prop-types';
import Button from '@material-ui/core/Button';
import IconButton from '@material-ui/core/IconButton';


function MultiButton(props) {

  const { className, size, type, variant, onClick, color="primary",children,title } = props;
  switch(type){

    case 'icon':
      return(
        <IconButton aria-haspopup={props['aria-haspopup']} aria-owns={props['aria-owns']} aria-label={props['aria-label']} title={title} size={size} variant={variant} className={className} color={color} onClick={onClick}>
             {children}
        </IconButton>
      );
    default:
        return(
          <Button aria-haspopup={props['aria-haspopup']} aria-owns={props['aria-owns']} aria-label={props['aria-label']} title={title} size={size} variant={variant} className={className} color={color} onClick={onClick}>
              {children}
          </Button>
        );
  }
}

MultiButton.propTypes = {
  children: PropTypes.object.isRequired,
};

export default MultiButton;