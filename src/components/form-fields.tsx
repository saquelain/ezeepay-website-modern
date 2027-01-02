export const field =
  "mt-2 w-full rounded-md border-[1.5px] border-ink/25 bg-white px-4 py-3 placeholder:text-ink/55 focus:border-ink";

export function Field({
  label,
  optional,
  ...props
}: React.ComponentProps<"input"> & { label: string; optional?: boolean }) {
  return (
    <label className="block font-semibold">
      {label}
      {optional && <span className="font-normal text-ink/75"> (optional)</span>}
      <input required={!optional} {...props} className={`${field} font-normal ${props.className ?? ""}`} />
    </label>
  );
}

export function TextArea({ label, ...props }: React.ComponentProps<"textarea"> & { label: string }) {
  return (
    <label className="block font-semibold">
      {label}
      <textarea required rows={2} {...props} className={`${field} resize-none font-normal`} />
    </label>
  );
}
