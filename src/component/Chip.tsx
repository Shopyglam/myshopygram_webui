import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export default function Chips(props: any) {
    const handleClick = () => {
        // console.info('You clicked the Chip.');
    };

    const handleDelete = () => {
        // console.info('You clicked the delete icon.');
    };

    return (
        <div>
            <Stack direction="row" spacing={1}>
                <Chip
                    label={props.label}
                    onClick={handleClick}
                    onDelete={handleDelete}
                />
            </Stack>
        </div>
    );
}