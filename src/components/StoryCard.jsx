import { Card, CardContent, Typography, Link as MuiLink, Box } from "@mui/material";
import Link from "next/link";

export default function StoryCard({ story, showDetailsLink = true }) {
  if (!story) return null;

  return (
    <Card variant="outlined" sx={{ mb: 2 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          <MuiLink
            href={story.url || "http://codinggita.com/"}
            target="_blank"
            rel="noopener"
            underline="hover"
          >
            {story.title || "Untitled"}
          </MuiLink>
        </Typography>

        <Typography variant="body2" color="text.secondary" gutterBottom>
          {story.points || 0} points • {story.author} •{" "}
          {new Date(story.created_at).toLocaleString()}
        </Typography>

        {showDetailsLink && (
          <Box>
            <Link href={`/story/${story.objectID}`}>Read details</Link>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
