"use client";

import { useFormContext, FieldValues, Path } from "react-hook-form";

type Props<T extends FieldValues> = {
  name: Path<T>;
  label: string;
  placeholder?: string;
  type?: string;
};

export default function FormInput<T extends FieldValues>({
  name,
  label,
  placeholder,
  type = "text",
}: Props<T>) {
  const {
    register,
    formState: { errors },
  } = useFormContext<T>();

  const error = errors[name]?.message as string | undefined;

  return (
    <div className="space-y-2">
      <label className="block font-medium">{label}</label>

      <input
        type={type}
        placeholder={placeholder}
        {...register(name)}
        className="border rounded p-3 w-full"
      />

      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}
