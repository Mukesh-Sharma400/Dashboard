import { useEffect, useState } from "react";
import { Box, Button, CircularProgress, Typography } from "@mui/material";

const SLOW_AFTER = 4000;

/* What a page shows while its query is loading or after it has failed */
const QueryStatus = ({ query }) => {
  const [isSlow, setIsSlow] = useState(false);
  const isWaiting = query.isFetching;

  useEffect(() => {
    setIsSlow(false);
    if (!isWaiting) return;
    const timer = setTimeout(() => setIsSlow(true), SLOW_AFTER);
    return () => clearTimeout(timer);
  }, [isWaiting]);

  return (
    <Box
      display="grid"
      justifyItems="center"
      alignContent="center"
      gap={2}
      minHeight={320}
      textAlign="center"
      role="status"
    >
      {isWaiting ? (
        <>
          <CircularProgress aria-label="Loading" />
          {isSlow && (
            <Typography color="text.secondary">
              The server is waking up. This can take a minute.
            </Typography>
          )}
        </>
      ) : (
        <>
          <Typography>
            {query.error?.data?.message ?? "Can't reach the server."}
          </Typography>
          <Button variant="outlined" onClick={query.refetch}>
            Try again
          </Button>
        </>
      )}
    </Box>
  );
};

export default QueryStatus;
