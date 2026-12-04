/** `invalid`: wrong email or password. `missing`: a field was left empty. */
export type LoginFormState = {
  status: "idle" | "missing" | "invalid" | "rate_limited" | "error";
  attempt: number;
  /** Echoed so the email survives a failed attempt (the password never is). */
  email: string;
};

export const initialLoginFormState: LoginFormState = { status: "idle", attempt: 0, email: "" };

export type LoginAction = (state: LoginFormState, formData: FormData) => Promise<LoginFormState>;
