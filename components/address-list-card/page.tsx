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
  Contact?: string;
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
        <div
          className={`${className} my-8 border-2 border-solid border-gray-300`}
          color={color}
          key={data?.address?.postalCode}
        >
          <div>
            <div className="m-4">
              {/* {!action ? <strong className="mt-2">Approved</strong> : ''} */}
              {/* {!action ? <strong className="mt-2 float-right text-blue-500">Edit</strong> : ''} */}
              <div className="flex justify-between">
              <p className="font-bold fs-18 mt-1 mb-4">Delivery Address</p> 
                <p className="float-right fs-18 cursor-pointer"> {action}</p>
              </div>
              <Typography variant={variant} className="fs-16">
                {data?.address?.street}{data?.address?.city},{data?.address?.state},{data?.address?.country},
                {data?.address?.postalCode}
              </Typography>
              <Typography>
                <span> {Contact}</span> : {data?.address?.Contact}
              </Typography>
            </div>
          </div>
        </div>
      )) : ''}
    </>
  );
}
