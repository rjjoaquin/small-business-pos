"use client";

import { useActionState } from "react";
import { login, type FormState } from "@/app/actions";
import { TextField } from "@/components/text-field";

const initial: FormState = {};

export function LoginForm() {
  const [state, action, pending] = useActionState(login, initial);

  return (
    <form action={action} className="mt-8 flex flex-col gap-4">
      <TextField
        id="pin"
        label="PIN"
        name="pin"
        type="password"
        autoFocus
        autoComplete="current-password"
        required
        minLength={8}
        maxLength={128}
        error={state.error}
      />
      <button type="submit" disabled={pending} className="button button-filled button-medium w-full">
        {pending ? "Checking…" : "Unlock"}
      </button>
    </form>
  );
}
