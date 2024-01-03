"use client"

import { createTheme } from '@mui/material/styles';
import { FONT_FAMILY, FONT_COLOR } from '../core/constant'

const theme = createTheme({
  typography: {
    fontFamily: FONT_FAMILY,
  },
  palette: {
    text: {
      primary: FONT_COLOR,
    },
  },
});

export default theme;