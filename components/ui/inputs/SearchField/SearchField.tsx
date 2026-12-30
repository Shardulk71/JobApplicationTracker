import InputAdornment from "@mui/material/InputAdornment";
import OutlinedInput from "@mui/material/OutlinedInput";
import clsx from "clsx";
import { SearchIcon } from "@/components/ui/icons/icons";
import styles from "./SearchField.module.css";

type SearchFieldProps = {
  /** Used as the placeholder and the accessible name. */
  label: string;
  value: string;
  onChange: (value: string) => void;
  showIcon?: boolean;
  className?: string;
};

export function SearchField({ label, value, onChange, showIcon = true, className }: SearchFieldProps) {
  return (
    <OutlinedInput
      type="search"
      size="small"
      placeholder={label}
      value={value}
      onChange={(event) => onChange(event.target.value)}
      startAdornment={
        showIcon && (
          <InputAdornment position="start">
            <SearchIcon className={styles.icon} />
          </InputAdornment>
        )
      }
      slotProps={{ input: { "aria-label": label } }}
      classes={{ input: styles.input, notchedOutline: styles.outline }}
      className={clsx(styles.searchField, className)}
    />
  );
}
