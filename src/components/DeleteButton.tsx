"use client";

type Props = {
  action: (formData: FormData) => Promise<void>;
  id: number;
  label?: string;
  confirmText?: string;
};

export default function DeleteButton({
  action,
  id,
  label = "Delete",
  confirmText = "Are you sure? This cannot be undone.",
}: Props) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(confirmText)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        className="text-sm font-medium text-red-600 hover:text-red-800"
      >
        {label}
      </button>
    </form>
  );
}
