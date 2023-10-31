"use client";
import React from "react";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Link from "next/link";

export default function Buttons(props: any) {
    const divStyle = {
    height: props.height,
    width: props.width,
    borderRadius:props.radius,
    backgroundColor:props.color,
    Padding:'0px 10px'
  };
  return (
    <div>
      <Stack direction="row" spacing={2}>
          <Button
            size={props.size}
            variant={props.variant}
            className={props.className}
            style={divStyle}
            onClick={props.onClick}
          >
            {props.name}
          </Button>
      </Stack>
    </div>
  );
}
