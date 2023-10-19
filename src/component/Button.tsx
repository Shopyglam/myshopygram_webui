"use client";
import React from "react";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Link from "next/link";

export default function Buttons(props: any) {
  const divStyle = {
    height: props.height,
    width: props.width,

  };
  return (
    <div>
      <Stack direction="row" spacing={2}>
        <Link href={"/"} style={divStyle}>
          <Button
            variant={props.variant}
            className="m-auto mt-5 width"
            style={divStyle}
          >
            {props.name}
          </Button>
        </Link>
      </Stack>
    </div>
  );
}
