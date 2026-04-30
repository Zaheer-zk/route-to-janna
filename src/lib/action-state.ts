export type FieldErrors = Record<string, string[] | undefined>;

export type FormActionState = {
  fieldErrors?: FieldErrors;
  message?: string;
  ok: boolean;
};

export const initialFormActionState: FormActionState = {
  ok: true,
};
