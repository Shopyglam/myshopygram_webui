import styles from '../pages/following.module.css';
import CloseIcon from '@mui/icons-material/Close';
import { Box, Divider, Grid, Avatar } from '@mui/material';

export default function Following() {
    return (
        <div>
            <nav>
                <h2 className={styles.header}>
                    Following
                    {/* <CloseIcon className={styles.closeIcon} /> */}
                </h2>
            </nav>
            <Divider />
            <Divider />
            <div className={styles.followingData}>
                <Box sx={{ flexGrow: 1 }}>
                    <Grid container>
                        <Grid item xs={3}>
                            <div> <Avatar src="/broken-image.jpg" /></div>
                        </Grid>
                        <Grid className={styles.followBox} item xs={8}>
                            <div><span>{'Shopygram'}</span></div>
                            <div className={styles.followers}><span>{'@Showpygram.com'}</span></div>
                        </Grid>
                    </Grid>
                </Box>
            </div>
            <Divider />
        </div>
    )
}