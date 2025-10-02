import * as React from "react";
import { cn } from "../lib/utils";
import { Label } from "./label";
import { Input } from "./input";

interface FormFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  containerClassName?: string;
}

const FormField = React.forwardRef<HTMLInputElement, FormFieldProps>(
  (
    { label, error, containerClassName, className, required, id, ...props },
    ref
  ) => {
    const fieldId = id || `field-${label.toLowerCase().replace(/\s+/g, "-")}`;

    return (
      <div className={cn("space-y-2", containerClassName)}>
        <Label htmlFor={fieldId} required={required} error={!!error}>
          {label}
        </Label>
        <Input
          id={fieldId}
          ref={ref}
          required={required}
          error={!!error}
          className={className}
          {...props}
        />
        {error && (
          <p className="text-sm text-red-600 dark:text-red-400 mt-1">{error}</p>
        )}
      </div>
    );
  }
);

FormField.displayName = "FormField";

export { FormField };
