import React from 'react';
import { storiesOf } from '@storybook/react';
import { ROUTES } from '../routes';
import { AppShell } from '../components'
import '../App.css'


storiesOf('AppShell', module)
  .add('Left Drawer', () => 
    <AppShell  
      /* Route Item {title,path,icon} */
      routes={ROUTES}
      /* Navigation types in ('btnav',lfdrawer') */
      navtype= {'btnav'}
    />
  )
  .add('Bottom Navigation', () => 
    <AppShell  
      /* Route Item {title,path,icon} */
      routes={ROUTES}
      /* Navigation types in ('btnav',lfdrawer') */
      navtype = {'btnav'}
    />
  );
