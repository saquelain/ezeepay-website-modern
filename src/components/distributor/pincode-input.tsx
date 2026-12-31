/** One field for the six digits of a PIN code. */
export default function PincodeInput({
  value,
  onChange,
  ...props
}: Omit<React.ComponentProps<"input">, "value" | "onChange"> & {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <input
      {...props}
      value={value}
      onChange={(event) => onChange(event.target.value.replace(/\D/g, "").slice(0, 6))}
      inputMode="numeric"
      autoComplete="postal-code"
      placeholder="110001"
      className="h-14 w-full min-w-0 rounded-md border-[1.5px] border-ink/25 bg-white px-4 text-xl font-semibold tracking-[0.12em] placeholder:font-normal placeholder:text-ink/55 focus:border-ink"
    />
  );
}
