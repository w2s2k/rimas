import { createMuiTheme } from '@material-ui/core/styles';

export default createMuiTheme({
    typography: {
      // Use the system font instead of the default Roboto font.
      fontFamily: [
        'Neue Montreal',
        '-apple-system',
        'BlinkMacSystemFont',
        '"Segoe UI"',
        'Roboto',
        '"Helvetica Neue"',
        'Arial',
        'sans-serif',
        '"Apple Color Emoji"',
        '"Segoe UI Emoji"',
        '"Segoe UI Symbol"',
      ].join(','),
      useNextVariants: true
    },
    palette: {
      primary: {
        light: '#BBDEFB',
        main: '#2196F3',
        dark: '#1976D2',
        contrastText: '#fff',
      },
      secondary: {
        light: '#FFECB3',
        main: '#FFC107',
        dark: '#FFA000',
        contrastText: '#000',
      },
    },
  });