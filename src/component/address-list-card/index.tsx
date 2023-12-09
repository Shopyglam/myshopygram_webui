import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { Button, CardActionArea, CardActions } from "@mui/material";

interface DynamicCardProps {
  onClick?: () => void;
  color?: "inherit" | "primary" | "secondary";
  variant?: "h5" | "body2";
  size?: "small" | "medium" | "large";
  className?: string;
  content?: contentData[] | null;
  action?: string;
  FlatNo?: string;
  Contact?: string
}
interface contentData {
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
    Contact: string; // Assuming Contact is part of the address object
  };
}

export default function AddressListCard(props: DynamicCardProps) {
  return (
    <>
      {props.content ? props.content.map((data: contentData) => (
        <Card
          className={`${props.className} mt-2 mb-5 rounded-lg`}
          color={props.color}
          key={data?.address?.postalCode}
        >
          <CardActionArea>
            <CardContent>
              {!props.action ? <strong className="mt-2">Aproved</strong> : ''}
              {!props.action ? <strong className="mt-2 float-right text-blue-500">Edit</strong> : ''}
              <Typography variant={props.variant}>
                {props.FlatNo} :{data?.address?.street}
              </Typography>
              <Typography>
                {data?.address?.city},{data?.address?.state},{data?.address?.country},
                {data?.address?.postalCode}
              </Typography>
              <Typography className="my-3">
                <span className="font-bold"> {props.Contact}</span>:
                {data?.address?.Contact}
              </Typography>
              {props.action ? <hr /> : ''}
              <Typography className="text-center align-middle mt-2">
                {props.action}
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      )) : ''}
    </>
  );
}
