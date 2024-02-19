'use client';
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { CardActionArea } from "@mui/material";

let listOfAddress = [
  {
    address: {
      street: "123 Main Street",
      city: "Cityville",
      state: "Stateville",
      postalCode: "12345",
      country: "Countryland",
      Contact: "999999999",
    },
  },
];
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
export default function DeliveryAddress({
  onClick = () => {},
  color = "primary",
  className = "",
  content = listOfAddress,
  action = "",
}) {
  return (
    <>
      {content.map((data: contentData) => (
        <Card
          className={`${className} mt-2 mb-5 mslightBlueBgColor`}
          color={color}
          key={data?.address?.postalCode}
        >
            <CardContent>
              <strong className="mt-2">Delivery Address</strong>
              <strong className="mt-2 float-right">Change</strong>
              <Typography>{data?.address?.street}</Typography>
              <Typography>
                {data?.address?.city},{data?.address?.state},
                {data?.address?.country},{data?.address?.postalCode}
              </Typography>
              <Typography className="my-3">
                <span className="font-bold"> Contact</span>:
                {data?.address?.Contact}
              </Typography>
              <Typography className="text-center align-middle mt-2">
                {action}
              </Typography>
            </CardContent>
        </Card>
      ))}
    </>
  );
}
