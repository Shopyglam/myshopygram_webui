// import { CardContent, Card } from "@/components/ui/card"
// import { TableCell, TableRow, TableBody, Table } from "@/components/ui/table"
import {
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableRow,
} from "@mui/material";
import styles from "../../seller/sales-report/styles.module.css";

export default function SalesReport() {
  return (
    <>
      <div className="p-4">
        <div className="flex">
          <ChevronLeftIcon className="text-gray-600" />
          <h1 className="font-semibold fs-20">Sales Report</h1>
          <div className="flex items-center space-x-2">
            <DownloadIcon className="text-gray-600" />
            <MoreVerticalIcon className="text-gray-600" />
          </div>
        </div>
        <div className="mt-4 grid grid-cols-2 gap-4">
          <Card className="bg-[#b88675]">
            <CardContent>
              <div className="text-center">
                <p className="text-2xl font-bold ">₹ 0</p>
                <p className="text-sm ">Today's</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-[#9db7a5] msWhiteTextColor">
            <CardContent>
              <div className="text-center">
                <p className="text-2xl font-bold">₹ 0</p>
                <p className="text-sm">Weekly</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-[#a49391] ">
            <CardContent>
              <div className="text-center msWhiteTextColor">
                <p className="text-2xl font-bold ">₹ 1841</p>
                <p className="text-sm ">Monthly</p>
              </div>
            </CardContent>
          </Card>
          <Card className="bg-[#607b8e]">
            <CardContent>
              <div className="text-center">
                <p className="text-2xl font-bold">₹ 2257</p>
                <p className="text-sm">Annual</p>
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="mt-4 flex justify-between  border-t border-b py-2">
        <h2 className="text-lg font-semibold">Sales</h2>
        <h2 className="text-lg font-semibold">Returns</h2>
      </div>
        <Table className={`w-full}`}>
          <TableBody className="w-full">
            {/* <TableRow className="font-medium text-center">
              <TableCell className="text-center font-semibold fs-16">
                Sales
              </TableCell>
              <TableCell></TableCell>
              <TableCell className="font-semibold fs-16">Returns</TableCell>
            </TableRow> */}
            <TableRow>
              <TableCell className="fs-16">7843-111681-3569</TableCell>
              <TableCell className="fs-16">19 Jan 24</TableCell>
              <TableCell className="fs-16">₹297.00</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="fs-16">7843-624369-9958</TableCell>
              <TableCell className="fs-16">17 Jan 24</TableCell>
              <TableCell className="fs-16">₹554.00</TableCell>
            </TableRow>
            <TableRow>
              <TableCell className="fs-16">7843-651953-3029</TableCell>
              <TableCell className="fs-16">17 Jan 24</TableCell>
              <TableCell className="fs-16">₹416.00</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
    </>
  );
}

function ChevronLeftIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function DownloadIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  );
}

function MoreVerticalIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="1" />
      <circle cx="12" cy="5" r="1" />
      <circle cx="12" cy="19" r="1" />
    </svg>
  );
}
