import { UseFormRegisterReturn } from "react-hook-form";

type Props = {
  label: string;
  placeholder?: string;
  type?: string;
  error?: string;
  register?: UseFormRegisterReturn;
};

export default function Input({
  label,
  placeholder,
  type = "text",
  error,
  register,
}: Props) {
  return (
    <div className="space-y-2">
      <label className="block font-medium">{label}</label>

      <input
        type={type}
        placeholder={placeholder}
        {...register}
        className="border rounded p-3 w-full"
      />

      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}
