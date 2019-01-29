export default theme => ({
    appBar: {
      position: "relative"
    },
    flex: {
      flex: 1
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
      }
    },
  
    paper: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: `${theme.spacing.unit * 2}px ${theme.spacing.unit * 3}px ${theme
        .spacing.unit * 3}px`,
      backgroundColor: 'inherit',
      boxShadow: 'none'
    },
    logo: {
      margin: theme.spacing.unit,
      marginBottom: theme.spacing.unit * 6,
      backgroundColor: "white",
      height:"60px"
    },
    form: {
      width: "100%", // Fix IE 11 issue.
      marginTop: theme.spacing.unit
    },
    submit: {
      marginTop: theme.spacing.unit * 3
    },
    option:{
      textAlign:'center',
      marginTop:0
    },
    social:{
      margin:'0 !important',
      marginBottom:'10px !important',
      width: '100%'
    }
  });