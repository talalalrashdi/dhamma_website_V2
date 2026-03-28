"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { LoaderCircle, SendHorizonal } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { useForm } from "react-hook-form";

import { type ContactInput, contactSchema } from "@/lib/schemas";

export function ContactForm() {
  const t = useTranslations("contactForm");
  const [feedback, setFeedback] = useState<{
    status: "success" | "error";
    message: string;
  } | null>(null);

  const {
    formState: { errors, isSubmitting },
    handleSubmit,
    register,
    reset,
    setValue,
    watch,
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      purpose: "creative-writing",
    },
  });

  const selectedPurpose = watch("purpose");

  const onSubmit = handleSubmit(async (values) => {
    setFeedback(null);

    const response = await fetch("/api/contact", {
      body: JSON.stringify(values),
      headers: {
        "Content-Type": "application/json",
      },
      method: "POST",
    });

    const data = (await response.json()) as { message?: string };

    if (!response.ok) {
      setFeedback({
        status: "error",
        message: data.message ?? t("error"),
      });
      return;
    }

    reset();
    setFeedback({
      status: "success",
      message: data.message ?? t("success"),
    });
  });

  const fieldClassName =
    "w-full rounded-[1.35rem] border border-[var(--color-border)] bg-white/72 px-4 py-3.5 text-sm outline-none transition placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-accent)] focus:bg-white/88 dark:bg-white/5 dark:focus:bg-white/8";

  return (
    <form className="w-full space-y-5" onSubmit={onSubmit}>
      <input type="hidden" {...register("purpose")} />

      <div className="space-y-2">
        <label className="text-sm font-semibold" htmlFor="name">
          {t("name")}
        </label>
        <input className={fieldClassName} id="name" {...register("name")} />
        {errors.name ? (
          <p className="text-sm text-[var(--color-accent-2)]">
            {errors.name.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold" htmlFor="email">
          {t("email")}
        </label>
        <input
          className={fieldClassName}
          id="email"
          type="email"
          {...register("email")}
        />
        {errors.email ? (
          <p className="text-sm text-[var(--color-accent-2)]">
            {errors.email.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold" htmlFor="phone">
          {t("phone")}
        </label>
        <input className={fieldClassName} id="phone" {...register("phone")} />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold">{t("purpose")}</label>
        <div className="flex flex-wrap gap-3">
          <button
            className={`inline-flex items-center justify-center rounded-full border px-5 py-3 text-sm font-semibold transition ${
              selectedPurpose === "creative-writing"
                ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                : "border-[var(--color-border)] bg-white/62 text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] dark:bg-white/5 dark:text-[var(--color-text-dark)]"
            }`}
            onClick={() =>
              setValue("purpose", "creative-writing", { shouldDirty: true })
            }
            type="button"
          >
            {t("purposeCreativeWriting")}
          </button>
          <button
            className={`inline-flex items-center justify-center rounded-full border px-5 py-3 text-sm font-semibold transition ${
              selectedPurpose === "digital-communication"
                ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                : "border-[var(--color-border)] bg-white/62 text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] dark:bg-white/5 dark:text-[var(--color-text-dark)]"
            }`}
            onClick={() =>
              setValue("purpose", "digital-communication", {
                shouldDirty: true,
              })
            }
            type="button"
          >
            {t("purposeDigitalCommunication")}
          </button>
          <button
            className={`inline-flex items-center justify-center rounded-full border px-5 py-3 text-sm font-semibold transition ${
              selectedPurpose === "visual-content"
                ? "border-[var(--color-primary)] bg-[var(--color-primary)] text-white"
                : "border-[var(--color-border)] bg-white/62 text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] dark:bg-white/5 dark:text-[var(--color-text-dark)]"
            }`}
            onClick={() =>
              setValue("purpose", "visual-content", { shouldDirty: true })
            }
            type="button"
          >
            {t("purposeVisualContent")}
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-semibold" htmlFor="message">
          {t("message")}
        </label>
        <textarea
          className={`${fieldClassName} min-h-36 resize-none`}
          id="message"
          {...register("message")}
        />
        {errors.message ? (
          <p className="text-sm text-[var(--color-accent-2)]">
            {errors.message.message}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 border-t border-[var(--color-border)] pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="muted text-sm">{t("helper")}</p>
          {feedback ? (
            <p
              className={`mt-2 text-sm ${
                feedback.status === "success"
                  ? "text-[var(--color-primary)] dark:text-white"
                  : "text-[var(--color-accent-2)]"
              }`}
            >
              {feedback.message}
            </p>
          ) : null}
        </div>

        <button
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70"
          disabled={isSubmitting}
          type="submit"
        >
          {isSubmitting ? (
            <LoaderCircle className="animate-spin" size={16} />
          ) : (
            <SendHorizonal size={16} />
          )}
          {t("submit")}
        </button>
      </div>
    </form>
  );
}
