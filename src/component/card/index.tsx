import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { Button, CardActionArea, CardActions } from "@mui/material";

interface DynamicCardProps {
  // text?: string;
  // onClick?: () => void;
  color?: 'inherit' | 'primary' | 'secondary';
  variant?: 'h5' | 'body2';
  // size?: 'small' | 'medium' | 'large';
  // disabled?: boolean;
  className?:string;
}

export default function Cards(props:DynamicCardProps) {
  
  return (
    <>
      <Card className={props.className} color={props.color}>
        <CardActionArea >
          <CardContent>
            {/* <Typography gutterBottom variant="h5" component="div"> */}
            <h1> Lizard </h1>
              
            {/* </Typography> */}
            <Typography variant={props.variant}>
              Lizards are a widespread group of squamate reptiles, with over
              6,000 species, ranging across all continents except Antarctica
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
    </>
  );
}