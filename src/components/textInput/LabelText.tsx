import React from 'react'
import { InputProps } from "./TextInputProps";
import { FieldValues } from 'react-hook-form';

const LabelText = <TForm extends FieldValues> ({
  label,
  error,
}: Pick<InputProps<TForm>, "label" | "error">) => {
  return (
    <span className="flex items-center justify-between gap-x-3">
      {label}
      {error && (
        <span
          role="alert"
          aria-hidden={error === undefined}
          className="flex items-center gap-1 text-xs text-gray-700 dark:text-gray-400"
        >
          {Array.isArray(error) ? (
            error.map((error) => (
              <span key={error.message}>{error.message}</span>
            ))
          ) : (
            <span>{error.message}</span>
          )}
        </span>
      )}
    </span>
  );
}

export default LabelText;