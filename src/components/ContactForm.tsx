"use client";

import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import useWeb3Forms from "@web3forms/react";

const web3FormsAccessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "";

interface ContactFormData {
  name: string;
  email: string;
  message: string;
  botcheck?: boolean;
}

interface ContactFormProps {
  className?: string;
}

export function ContactForm({ className = "" }: Readonly<ContactFormProps>) {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitSuccessful, isSubmitting },
  } = useForm<ContactFormData>({ mode: "onTouched" });
  const [isSuccess, setIsSuccess] = useState(false);
  const userName = useWatch({ control, name: "name", defaultValue: "Someone" });

  const { submit: onSubmit } = useWeb3Forms<ContactFormData>({
    access_key: web3FormsAccessKey,
    settings: {
      from_name: "Lya Dynamics Contact Form",
      subject: `${userName} sent a message from Lya Dynamics Contact Form`,
    },
    onSuccess: () => {
      setIsSuccess(true);
      reset();
    },
    onError: () => {
      setIsSuccess(false);
    },
  });

  return (
    <div className={className}>
      {!isSubmitSuccessful && (
        <form
          onSubmit={handleSubmit(onSubmit)}
          aria-busy={isSubmitting}
          className="form"
          noValidate
        >
          <input
            type="checkbox"
            hidden
            tabIndex={-1}
            aria-hidden="true"
            {...register("botcheck")}
          />

          <div className="form__row">
            <label htmlFor="full_name">Full name</label>
            <input
              type="text"
              id="full_name"
              autoComplete="name"
              aria-invalid={errors.name ? true : undefined}
              aria-describedby="full_name_error"
              {...register("name", {
                required: "Enter your full name",
                maxLength: {
                  value: 80,
                  message: "Use 80 characters or fewer",
                },
              })}
            />
            <p className="form__error" id="full_name_error" aria-live="polite">
              {errors.name?.message}
            </p>
          </div>

          <div className="form__row">
            <label htmlFor="email">Email address</label>
            <input
              type="email"
              id="email"
              autoComplete="email"
              aria-invalid={errors.email ? true : undefined}
              aria-describedby="email_error"
              {...register("email", {
                required: "Enter your email address",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Write the address as name@example.com",
                },
              })}
            />
            <p className="form__error" id="email_error" aria-live="polite">
              {errors.email?.message}
            </p>
          </div>

          <div className="form__row">
            <label htmlFor="message">Your message</label>
            <textarea
              rows={4}
              id="message"
              aria-invalid={errors.message ? true : undefined}
              aria-describedby="message_error"
              {...register("message", { required: "Enter your message" })}
              required
            />
            <p className="form__error" id="message_error" aria-live="polite">
              {errors.message?.message}
            </p>
          </div>

          <button type="submit" className="btn" disabled={isSubmitting}>
            {isSubmitting ? "Sending…" : "Send message"}
          </button>
        </form>
      )}

      {isSubmitSuccessful && (
        <div className="form__result" role="status">
          <h3>
            {isSuccess
              ? "Thanks for contacting us. We will get back to you soon."
              : "Your message did not go through. Try again, or call or email us."}
          </h3>
          <button
            type="button"
            className="btn btn--clear"
            onClick={() => reset(undefined, { keepValues: !isSuccess })}
          >
            Back to the form
          </button>
        </div>
      )}
    </div>
  );
}
