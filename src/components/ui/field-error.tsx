export function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) {
    return null;
  }

  return <p className="text-sm font-medium text-red-600">{errors[0]}</p>;
}
