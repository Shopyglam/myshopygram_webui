'use client';
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { CardActionArea } from "@mui/material";

let listOfAddress = [
  {
    "address": {
      "street": "123 Main Street",
      "city": "Cityville",
      "state": "Stateville",
      "postalCode": "12345",
      "country": "Countryland",
      "Contact": "999999999"
    }
  },
]
interface contentData {
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
    Contact: string; 
  };
}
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


export const AddressListCard : React.FC<DynamicCardProps> = ({
  onClick = () => { },
  color = 'primary',
  variant = 'body2',
  size = 'medium',
  className ='',
  content = listOfAddress,
  action = '',
  FlatNo ='',
  Contact = ''

}) =>{
  return (
    <>
      {content ? content.map((data: contentData) => (
        <Card
          className={`${className} mt-2 mb-5 rounded-lg`}
          color={color}
          key={data?.address?.postalCode}
        >
          <CardActionArea>
            <CardContent>
              {!action ? <strong className="mt-2">Aproved</strong> : ''}
              {!action ? <strong className="mt-2 float-right text-blue-500">Edit</strong> : ''}
              <Typography variant={variant}>
                {FlatNo} :{data?.address?.street}
              </Typography>
              <Typography>
                {data?.address?.city},{data?.address?.state},{data?.address?.country},
                {data?.address?.postalCode}
              </Typography>
              <Typography className="my-3">
                <span className="font-bold"> {Contact}</span>:
                {data?.address?.Contact}
              </Typography>
              {action ? <hr /> : ''}
              <Typography className="text-center align-middle mt-2">
                {action}
              </Typography>
            </CardContent>
          </CardActionArea>
        </Card>
      )) : ''}
    </>
  );
}
