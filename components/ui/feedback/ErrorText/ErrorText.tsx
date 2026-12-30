import Typography from "@mui/material/Typography";

/** Why something the user asked for did not work. Screen readers announce it. Shows nothing without a message. */
export function ErrorText({ children }: { children?: string }) {
  if (!children) return null;
  return (
    <Typography role="alert" variant="body2" color="error">
      {children}
    </Typography>
  );
}
