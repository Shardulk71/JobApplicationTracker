import FormControl from "@mui/material/FormControl";
import FormHelperText from "@mui/material/FormHelperText";
import FormLabel from "@mui/material/FormLabel";
import OutlinedInput from "@mui/material/OutlinedInput";
import clsx from "clsx";
import { useId } from "react";
import { ErrorIcon } from "@/components/ui/icons/icons";
import styles from "./TextInput.module.css";

type TextInputProps = {
  label: string;
  name: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  /** Makes a tall box for longer text, this many lines high. */
  rows?: number;
  required?: boolean;
  autoFocus?: boolean;
  /** Something to look at that does not stop the user, such as a missing detail. */
  warning?: string;
  /** A problem the user must fix. Shown instead of the warning. */
  error?: string;
  className?: string;
};

/** A text box with its label above and any message below. */
export function TextInput({
  label,
  name,
  value,
  onChange,
  placeholder,
  rows,
  required = false,
  autoFocus,
  warning,
  error,
  className,
}: TextInputProps) {
  const id = useId();
  const messageId = `${id}-message`;
  const message = error ?? warning;

  return (
    <FormControl
      data-tone={error ? "error" : "secondary"}
      className={clsx(styles.textInput, message && styles.hasMessage, className)}
    >
      <FormLabel htmlFor={id} className={styles.label}>
        {label}
      </FormLabel>
      <OutlinedInput
        id={id}
        name={name}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoFocus={autoFocus}
        multiline={rows !== undefined}
        rows={rows}
        slotProps={{
          input: {
            "aria-describedby": message ? messageId : undefined,
            "aria-invalid": Boolean(error),
            "aria-required": required,
          },
        }}
        classes={{ input: styles.input, notchedOutline: styles.outline }}
        className={clsx(styles.field, rows !== undefined && styles.tall)}
      />
      {message && (
        <FormHelperText id={messageId} className={styles.message}>
          <ErrorIcon className={styles.messageIcon} />
          {message}
        </FormHelperText>
      )}
    </FormControl>
  );
}
