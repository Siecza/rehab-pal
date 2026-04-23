import { forwardRef } from "react";
import { Textarea } from "@mantine/core";
import type { TextareaProps } from "@mantine/core";
import styles from "./BaseTextarea.module.scss";

type BaseTextareaProps = TextareaProps;

const BaseTextarea = forwardRef<HTMLTextAreaElement, BaseTextareaProps>(
  ({ classNames, ...props }, ref) => {
    return (
      <Textarea
        ref={ref}
        classNames={{
          input: styles.input,
          label: styles.label,
          description: styles.description,
          error: styles.error,
          ...classNames,
        }}
        {...props}
      />
    );
  }
);

BaseTextarea.displayName = "BaseTextarea";

export default BaseTextarea;
