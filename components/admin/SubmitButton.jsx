import { useFormStatus } from "react-dom";

export default function SubmitButton({ disabled = false, label = "Simpan" }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending || disabled}
      aria-busy={pending}
      className="cta-button min-h-12 w-full rounded-lg px-5 py-3 text-base font-semibold sm:w-auto"
    >
      {pending ? "Menyimpan..." : label}
    </button>
  );
}
