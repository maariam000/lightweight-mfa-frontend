"use client";

import Image from "next/image";
import React, { useEffect, useState } from "react";
import lightweightLogo from "@/public/assets/logo.svg";

import { Field, FieldLabel, FieldSet, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import z from "zod";
import Link from "next/link";
import toast from "react-hot-toast";

import SessionStorageService from "@/utils/SessionStorage";
import { ExtendedFetchBaseQueryError } from "@/types";
import { RegisterTypes } from "@/types/authTypes";

import { registerFormSchema } from "@/ValidationSchema/authSchema";

import { useRegisterUserMutation } from "@/features/authSlice";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const Page = () => {
  const router = useRouter();
  const [phoneNumber, setPhoneNumber] = useState("");

  // React-hook-form setup (replaces your old RegistrationValidation())
  const form = useForm<z.infer<typeof registerFormSchema>>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      password: "",
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  const [registerUser, { isLoading, error, data, isSuccess }] =
    useRegisterUserMutation();

  const onSubmit = async (values: z.infer<typeof registerFormSchema>) => {
    const formattedPhone =
      values.phoneNumber.charAt(0) === "0"
        ? `+234${values.phoneNumber.slice(1)}`
        : `+234${values.phoneNumber}`;

    setPhoneNumber(formattedPhone);

    const payload: RegisterTypes = {
      phone: formattedPhone,
      email: values.email,
      password: values.password,
      firstName: values.firstName,
      lastName: values.lastName,
    };

    await registerUser(payload);
  };

  useEffect(() => {
    if (error) {
      toast.error((error as ExtendedFetchBaseQueryError)?.data?.message);
    }
  }, [error]);

  useEffect(() => {
    if (isSuccess) {
      toast.success("Registration successful");
      SessionStorageService.setItem("user-email", form.getValues("email"));
      router.push("/verify-account");
    }
  }, [isSuccess]);

  return (
    <div className="flex min-h-screen w-full gradient__bg flex-col justify-center px-20 py-15">
      <div className="flex items-center justify-between gap-10">
        {/* Left Side */}
        <div className="w-1/2 flex items-center justify-center h-[150px] text-white">
          <p className="text-6xl w-1/5">
            Light <span className="font-bold">Weight</span>
          </p>

          <div className="flex flex-col items-start h-full">
            <Image src={lightweightLogo} alt="logo" />
          </div>
        </div>

        {/* Register Card */}
        <div className="flex flex-col p-10 bg-white w-2/5 rounded-2xl py-4">
          <div className="w-11/12">
            <p className="text-[#8A9094]">Welcome to Lightweight</p>
            <p className="font-bold text-[40px] text-[#3F3F3F]">
              Create an account
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="w-full mt-4">
              <FieldSet>
                <FieldGroup className="space-y-4">
                  {/* First Name */}
                  <Field className="-my-2.5">
                    <FieldLabel className="text-[#8A9094]">
                      First Name
                    </FieldLabel>
                    <Input
                      className="py-5.5"
                      placeholder="John"
                      {...register("firstName")}
                    />
                    {errors.firstName && (
                      <p className="text-red-500 text-sm">
                        {errors.firstName.message}
                      </p>
                    )}
                  </Field>

                  {/* Last Name */}
                  <Field className="-my-2.5">
                    <FieldLabel className="text-[#8A9094]">
                      Last Name
                    </FieldLabel>
                    <Input
                      placeholder="Doe"
                      {...register("lastName")}
                      className="py-5.5"
                    />
                    {errors.lastName && (
                      <p className="text-red-500 text-sm">
                        {errors.lastName.message}
                      </p>
                    )}
                  </Field>

                  {/* Email */}
                  <Field className="-my-2.5">
                    <FieldLabel className="text-[#8A9094]">
                      Email Address
                    </FieldLabel>
                    <Input
                      type="email"
                      className="py-5.5"
                      placeholder="johndoe@yahoo.com"
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm">
                        {errors.email.message}
                      </p>
                    )}
                  </Field>

                  {/* Phone */}
                  <Field className="-my-2.5">
                    <FieldLabel className="text-[#8A9094]">
                      Phone Number
                    </FieldLabel>
                    <Input
                      className="py-5.5"
                      placeholder="09011111111"
                      {...register("phoneNumber")}
                    />
                    {errors.phoneNumber && (
                      <p className="text-red-500 text-sm">
                        {errors.phoneNumber.message}
                      </p>
                    )}
                  </Field>

                  {/* PIN */}
                  <Field className="-my-2.5">
                    <FieldLabel className="text-[#8A9094] ">
                      Password
                    </FieldLabel>
                    <Input
                      className="py-5.5"
                      type="password"
                      placeholder="******"
                      {...register("password")}
                    />
                    {errors.password && (
                      <p className="text-red-500 text-sm">
                        {errors.password.message}
                      </p>
                    )}
                  </Field>
                </FieldGroup>
              </FieldSet>

              <Button
                type="submit"
                className="w-full my-6 hover:text-white  button__bg py-5.5 text-white"
              >
                {isLoading ? "Creating Account..." : "Register"}
              </Button>
            </form>

            <p className="text-[#8A9094] font-light">
              Already have an account?{" "}
              <Link className="underline" href="/login">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
