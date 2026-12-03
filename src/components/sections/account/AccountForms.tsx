"use client";

import { useId, useState, type FormEvent } from "react";
import { Button, EMAIL_PATTERN, errorProps, Field, Heading, Input, Tabs } from "@/components/ui";

type Errors = Record<string, string | undefined>;

function LoginForm() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next: Errors = {
      user: String(data.get("user") ?? "").trim() ? undefined : "Please enter your email or username.",
      password: String(data.get("password") ?? "") ? undefined : "Please enter your password.",
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;
    // TODO: sign in with Shopify (Customer Account API) once accounts are connected.
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Field id={`${id}-user`} label="Email or Username" hideLabel error={errors.user}>
        <Input id={`${id}-user`} name="user" autoComplete="username" placeholder="Email or Username" required {...errorProps(`${id}-user`, errors.user)} />
      </Field>
      <Field id={`${id}-password`} label="Password" hideLabel error={errors.password}>
        <Input
          id={`${id}-password`}
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Password"
          required
          {...errorProps(`${id}-password`, errors.password)}
        />
      </Field>
      <div className="flex flex-wrap items-center justify-between gap-4 text-small">
        <label className="flex items-center gap-2">
          <input type="checkbox" name="remember-me" className="size-4 accent-brand" />
          Remember me
        </label>
        {/* TODO: password reset flow (Shopify Customer Account API). The current site links to wp-login.php. */}
        <span className="text-ink-muted">Forgot password?</span>
      </div>
      <Button type="submit" className="w-full">
        SIGN IN
      </Button>
    </form>
  );
}

function SignupForm() {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const password = String(data.get("password") ?? "");
    const next: Errors = {
      email: EMAIL_PATTERN.test(String(data.get("email") ?? "").trim()) ? undefined : "Please enter a valid email.",
      name: String(data.get("name") ?? "").trim() ? undefined : "Please enter your full name.",
      password: password.length >= 8 ? undefined : "Use at least 8 characters.",
      confirm: data.get("confirm") === password ? undefined : "Passwords do not match.",
    };
    setErrors(next);
    if (Object.values(next).some(Boolean)) return;
    // TODO: create the customer in Shopify once accounts are connected.
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <Field id={`${id}-email`} label="Email" error={errors.email}>
        <Input id={`${id}-email`} name="email" type="email" autoComplete="email" required {...errorProps(`${id}-email`, errors.email)} />
      </Field>
      <Field id={`${id}-name`} label="Full Name" error={errors.name}>
        <Input id={`${id}-name`} name="name" autoComplete="name" required {...errorProps(`${id}-name`, errors.name)} />
      </Field>
      <Field id={`${id}-password`} label="Password" error={errors.password}>
        <Input
          id={`${id}-password`}
          name="password"
          type="password"
          autoComplete="new-password"
          required
          {...errorProps(`${id}-password`, errors.password)}
        />
      </Field>
      <Field id={`${id}-confirm`} label="Confirm password" hideLabel error={errors.confirm}>
        <Input
          id={`${id}-confirm`}
          name="confirm"
          type="password"
          autoComplete="new-password"
          placeholder="Confirm password"
          required
          {...errorProps(`${id}-confirm`, errors.confirm)}
        />
      </Field>
      <Button type="submit" className="w-full">
        Register
      </Button>
    </form>
  );
}

/**
 * Login / Signup tabs (UI and validation only).
 * "page" variant: /login-register (title above the tabs);
 * "account" variant: /my-account (titles inside each tab).
 */
export function AccountForms({ variant }: { variant: "page" | "account" }) {
  const inner = variant === "account";
  return (
    <Tabs
      label="Account"
      items={[
        {
          id: "login",
          label: "Login",
          content: (
            <>
              {inner ? (
                <Heading level={2} size="h2" className="mb-8 text-center">
                  LOGIN NOW
                </Heading>
              ) : null}
              <LoginForm />
            </>
          ),
        },
        {
          id: "signup",
          label: "Signup",
          content: (
            <>
              {inner ? (
                <Heading level={2} size="h2" className="mb-8 text-center">
                  Create an Account
                </Heading>
              ) : null}
              <SignupForm />
            </>
          ),
        },
      ]}
    />
  );
}
