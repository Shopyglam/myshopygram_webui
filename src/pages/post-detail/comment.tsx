import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import CloseIcon from '@mui/icons-material/Close';
import Slide from '@mui/material/Slide';
import { Avatar, Divider, List, ListItem, ListItemAvatar, ListItemText, useMediaQuery } from '@mui/material';
import { TransitionProps } from '@mui/material/transitions';
import { MSButton } from '../../component/button';
import { MentionsInput, Mention } from 'react-mentions';

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & {
    children: React.ReactElement;
  },
  ref: React.Ref<unknown>,
) {
  return <Slide direction="up" ref={ref} {...props} />;
});

export default function CommentModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [isCommentModalOpen, setCommentModalOpen] = React.useState(false);
  const [open, setOpen] = useState(false);
  const isSmallScreen = useMediaQuery('(max-width:600px)');
  const isMediumScreen = useMediaQuery('(min-width:601px) and (max-width:900px)');
  const isLargeScreen = useMediaQuery('(min-width:901px)');

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  let dialogWidth = '100%';

  if (isMediumScreen) {
    dialogWidth = '70%';
  } else if (isLargeScreen) {
    dialogWidth = '75%';
  }
  const [value, setValue] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  interface SuggestionDataItem {
    id: string;
    display: string;
  }

  const users: SuggestionDataItem[] = [
    { id: '1', display: 'Abdul' },
    { id: '2', display: 'Muzzammil' },
    { id: '3', display: 'Ashok', },
  ];

  return (
    <>
      <Dialog
        fullScreen
        open={isOpen}
        onClose={onClose}
        TransitionComponent={Transition}
        sx={{maxWidth: dialogWidth, width: '100%',marginLeft: 'auto',marginRight: 'auto'}}
      >
        <AppBar sx={{ position: 'relative' }} className='p-0'>
          <Toolbar className="bg-white text-black">
            <Typography sx={{ ml: 2, flex: 1 }}  variant="h6" component="div">
              Comment
            </Typography>
            <IconButton color="inherit" onClick={onClose} aria-label="close">
              <CloseIcon />
            </IconButton>
          </Toolbar>
        </AppBar>

        <div className="absolute bottom-4 w-full p-3">
          <MentionsInput
            value={value}
            allowSuggestionsAboveCursor={true}
            forceSuggestionsAboveCursor={true}
            allowSpaceInQuery={true}
            onChange={(e) => setValue(e.target.value)}
            placeholder='     Type comment here...'
            className='border-gray-800 border-1 rounded-xl h-11 my-4'
          >
            <Mention
              trigger="@"
              data={users}
              renderSuggestion={(suggestion, search, highlightedDisplay) => (
                <div className='border-gray-300 border-1 rounded'>
                  <List className='p-0 m-0 border-none'>
                    <ListItem className='hover:bg-slate-300'>
                      <ListItemAvatar>
                        <Avatar src="/broken-image.jpg" />
                      </ListItemAvatar>
                      <ListItemText

                        primary={highlightedDisplay}
                        secondary="@Shopygram.com @Shopygram.com @Shopygram.com @Shopygram.com"
                      />
                    </ListItem>
                  </List>
                  <Divider />
                </div>
              )}
            />
          </MentionsInput>
          <MSButton text="Post Comment" className="w-full rounded-xl" />
        </div>
      </Dialog>
    </>
  );
};