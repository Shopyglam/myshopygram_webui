import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import { Box, Drawer, Typography } from '@mui/material';
import styles from '../shared/LeftNavigations.module.css'
export default function RightNavigation(prop: any) {
  return (
    <div>
      <Drawer className={styles.mobileDrawer} variant="permanent" anchor="right">
        <Box sx={{ width: 320 }}>
          <Typography className='mt-2 text-center'>
            Suggested for you
          </Typography>
          <List
            aria-labelledby="ellipsis-list-demo"
            sx={{ '--ListItemDecorator-size': '56px' }}
          >
            <ListItem>
              <Avatar src="/static/images/avatar/1.jpg" />
              <ListItemText className='m-2'
              >
                <span>Abdul</span>  <span className='float-lg-end'>follow</span>
                <h5> abdulhashim85</h5>

              </ListItemText>
            </ListItem>
            <ListItem>
              <Avatar src="/static/images/avatar/2.jpg" />
              <ListItemText className='m-2'>
                <span>kashi@123</span>  <span className='float-lg-end'>follow</span>
                <h5>Khashinath</h5>

              </ListItemText>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </div>
  );
}