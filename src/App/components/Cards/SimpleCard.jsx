import React from 'react';
import PropTypes from 'prop-types';
import capitalize from 'capitalize';
import { withStyles } from '@material-ui/core/styles';
import Edit from '@material-ui/icons/Edit';
import Bookmark from '@material-ui/icons/Bookmark';
import Delete from '@material-ui/icons/Delete';
import Card from '@material-ui/core/Card';
import Tooltip from '@material-ui/core/Tooltip';
import CardActions from '@material-ui/core/CardActions';
import CardHeader from '@material-ui/core/CardHeader';
import { Button } from '../'
const styles = {
  card: {
    minWidth: 275,
  },
  title: {
    fontSize: 14,
  },
  pos: {
    marginBottom: 12,
  },
  cardAction:{
    align: 'right'
  }
};

function SimpleCard(props) {
  const { 
    classes,
    data={
      title:"No Title",
      subheader:"last update - 17 January, 2019",
      onClick:(trigger,key)=>()=>{},
    },
    key=0 
  } = props;

  return (
    <Card className={classes.card}>
     <CardHeader
          action={
            <Tooltip title="Pin To Top" aria-label="Pin">
                <Button type={'icon'}  onClick={data.onClick('pin',key)} className={classes.menuButton} color="default" >
                    <Bookmark />
                </Button>
            </Tooltip>
          }
          title={capitalize.words(data.title)}
          subheader={capitalize.words(data.subheader)}
        />
      <CardActions  className={classes.cardAction}>
      <Tooltip title="Edit Item" aria-label="Edit">
        <Button type={'icon'} onClick={data.onClick('edit',key)} color="default" >
            <Edit />
        </Button>
      </Tooltip>
      <Tooltip title="Delete Item" aria-label="Delete">
        <Button type={'icon'}  onClick={data.onClick('delete',key)} className={classes.menuButton} color="default" >
            <Delete />
        </Button>
      </Tooltip>
      
      </CardActions>
    </Card>
  );
}

SimpleCard.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default withStyles(styles)(SimpleCard);