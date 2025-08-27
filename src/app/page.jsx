"use client";

import { Container, Typography, Button, Box } from "@mui/material";
import Link from "next/link";
import SearchWidget from "../components/SearchWidget";

export default function Home() {
  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>Mini Assignment 1 — Tech News</Typography>


      <Box sx={{ mb: 3 }}>
        <Typography><b>CSR:</b> Page loads first, then data comes with JS fetch.</Typography>
        <Typography><b>SSR:</b> Server prepares page on every request.</Typography>
        <Typography><b>SSG:</b> Page is pre-built at build time, very fast.</Typography>
        <Typography><b>ISR:</b> Like SSG but re-builds after some time interval.</Typography>
      </Box>

      <Box sx={{ display: "flex", gap: 2, mb: 4 }}>
        <Button variant="contained" component={Link} href="/top-news">Top News</Button>
        <Button variant="outlined" component={Link} href="/story/38600909">Sample Story</Button>
      </Box>

      <SearchWidget />
    </Container>
  );
}
