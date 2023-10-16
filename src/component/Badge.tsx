
import Stack from '@mui/material/Stack';
import MuiBadge from '@mui/material/Badge';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';

export default function Badges(props: any) {
    return (
        <div>
            <Stack spacing={props.count} direction="row" sx={{ color: 'action.active' }}>
                <MuiBadge color="error" badgeContent={100}>
                    <NotificationsNoneOutlinedIcon sx={{ fontSize: 30 }} />
                </MuiBadge>
            </Stack>
        </div>
    );
}