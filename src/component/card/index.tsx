import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import { Button, CardActionArea, CardActions } from "@mui/material";

interface DynamicCardProps {
  onClick?: () => void;
  color?: 'inherit' | 'primary' | 'secondary';
  variant?: 'h5' | 'body2';
  size?: 'small' | 'medium' | 'large';
  className?:string;
  content?:string
}

export default function Cards(props:DynamicCardProps) {
  
  return (
    <>
      <Card className={props.className} color={props.color}>
        <CardActionArea >
          <CardContent>
            <h1> Lizard </h1>
            <Typography variant={props.variant}>
             {props.content}
            </Typography>
          </CardContent>
        </CardActionArea>
      </Card>
    </>
  );
}