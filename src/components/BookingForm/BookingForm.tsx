"use client";

import Image from "next/image";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";

import { createBookingRequest } from "@/services/cars";
import type { BookingRequest } from "@/types/cars";

import css from "./BookingForm.module.css";

interface BookingFormProps {
  carId: string;
}

const validationSchema = Yup.object({
  name: Yup.string().trim().required("Please enter your name."),
  email: Yup.string()
    .trim()
    .email("Please enter a valid email.")
    .required("Please enter your email."),
  comment: Yup.string(),
});

export default function BookingForm({ carId }: BookingFormProps) {
  const formik = useFormik<BookingRequest>({
    initialValues: {
      name: "",
      email: "",
      comment: "",
    },
    validationSchema,
    onSubmit: async (values, { resetForm }) => {
      try {
        const response = await createBookingRequest(carId, values);

        toast.success(response.message);
        resetForm();
      } catch {
        toast.error("Failed to send booking request. Please try again.");
      }
    },
  });

  const nameError = Boolean(formik.touched.name && formik.errors.name);
  const emailError = Boolean(formik.touched.email && formik.errors.email);

  return (
    <section className={css.formWrapper}>
      <h2 className={css.title}>Book your car now</h2>

      <p className={css.description}>
        Stay connected! We are always ready to help you.
      </p>

      <form className={css.form} onSubmit={formik.handleSubmit} noValidate>
        <div className={css.field}>
          <div
            className={`${css.inputWrapper} ${nameError ? css.invalid : ""}`}
          >
            {(formik.values.name || nameError) && (
              <label htmlFor="name" className={css.label}>
                Name*
              </label>
            )}

            <input
              id="name"
              type="text"
              name="name"
              placeholder="Name*"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={css.input}
              aria-invalid={nameError}
              aria-describedby={nameError ? "name-error" : undefined}
            />

            {nameError && (
              <Image
                src="/error.svg"
                alt=""
                width={20}
                height={20}
                className={css.errorIcon}
              />
            )}
          </div>

          {nameError && (
            <span id="name-error" className={css.error}>
              {formik.errors.name}
            </span>
          )}
        </div>

        <div className={css.field}>
          <div
            className={`${css.inputWrapper} ${emailError ? css.invalid : ""}`}
          >
            {(formik.values.email || emailError) && (
              <label htmlFor="email" className={css.label}>
                Email*
              </label>
            )}

            <input
              id="email"
              type="email"
              name="email"
              placeholder="Email*"
              value={formik.values.email}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className={css.input}
              aria-invalid={emailError}
              aria-describedby={emailError ? "email-error" : undefined}
            />

            {emailError && (
              <Image
                src="/error.svg"
                alt=""
                width={20}
                height={20}
                className={css.errorIcon}
              />
            )}
          </div>

          {emailError && (
            <span id="email-error" className={css.error}>
              {formik.errors.email}
            </span>
          )}
        </div>

        <div className={css.field}>
          <textarea
            name="comment"
            placeholder="Comment"
            value={formik.values.comment}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className={css.textarea}
          />
        </div>

        <button
          type="submit"
          className={css.submitButton}
          disabled={formik.isSubmitting}
        >
          {formik.isSubmitting ? "Sending..." : "Send"}
        </button>
      </form>
    </section>
  );
}
