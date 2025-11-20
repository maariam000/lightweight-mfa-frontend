"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { log } from "console";
import { useForm } from "react-hook-form";
import { z } from "zod";

export const loginFormSchema = z.object({
  email: z.email(),
  password: z.string().min(1, {
    message: "Password is required",
  }),
});

const LoginValidation = () =>
  useForm<z.infer<typeof loginFormSchema>>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

export const registerFormSchema = z.object({
  email: z.email(),
  phoneNumber: z.string().min(1, {
    message: "Mobile number is required",
  }),
  password: z
    .string()
    .min(8, {
      message: "Password must be at least 8 characters",
    })
    .refine((password) => /[A-Z]/.test(password), {
      message: "Password must an uppercase",
    })
    .refine((password) => /[a-z]/.test(password), {
      message: "Password must contain a lowercase",
    })
    .refine((password) => /[0-9]/.test(password), {
      message: "Password must contain a number",
    }),

  firstName: z.string().min(1, {
    message: "Please provide your name",
  }),
  lastName: z.string().min(1, {
    message: "Please provide your name",
  }),
});

const RegistrationValidation = () =>
  useForm<z.infer<typeof registerFormSchema>>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      email: "",
      password: "",
      phoneNumber: "",
      firstName: "",
      lastName: "",
    },
  });

export const otpSchema = z.object({
  verificationCode: z.string().min(6, {
    message: "Your one-time password must be 6 digits",
  }),
});

export const loginOtpSchema = z.object({
  loginOtp: z.string().min(6, {
    message: "Your one-time password must be 6 digits",
  }),
});

const OTPValidation = () =>
  useForm<z.infer<typeof otpSchema>>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      verificationCode: "",
    },
  });
const LoginOTPValidation = () =>
  useForm<z.infer<typeof loginOtpSchema>>({
    resolver: zodResolver(loginOtpSchema),
    defaultValues: {
      loginOtp: "",
    },
  });

export {
  LoginValidation,
  RegistrationValidation,
  OTPValidation,
  LoginOTPValidation,
};
