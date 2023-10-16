import Button from '@mui/material/Button';
import ButtonGroup from '@mui/material/ButtonGroup';
export default function ButtonGroups(props:any){
    return (
       <div>
        <ButtonGroup variant={props.variant} aria-label={props.ariaLabel}>
      <Button>One</Button>
      <Button>Two</Button>
      <Button>Three</Button>
    </ButtonGroup>
       </div>
      );
}