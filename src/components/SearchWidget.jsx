"use client";

import { useState } from "react";
import { Box, TextField, Button, Typography, List, ListItem } from "@mui/material";
import Link from "next/link";

export default function SearchWidget() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setSearched(true);
    setResults([]);
    try {
      const res = await fetch(`https://hn.algolia.com/api/v1/search?query=${query}&tags=story&hitsPerPage=5`);
      const data = await res.json();
      setResults(data.hits);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>Search Stories (CSR)</Typography>
      <Box sx={{ display: "flex", gap: 1, mb: 2 }}>
        <TextField
          label="Enter keyword"
          size="small"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Button variant="contained" onClick={handleSearch}>Search</Button>
      </Box>

      {loading && <Typography>Searching...</Typography>}
      {!loading && searched && results.length === 0 && (
        <Typography>No results.</Typography>
      )}

      <List>
        {results.map((story) => (
          <ListItem key={story.objectID}>
            <Link href={`/story/${story.objectID}`}>{story.title || "Untitled"}</Link>
          </ListItem>
        ))}
      </List>
    </Box>
  );
}
