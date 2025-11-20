"use client";

import Image from "next/image";
import lightweightLogo from "@/public/assets/logo.svg";
import { Field, FieldLabel, FieldSet, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { loginFormSchema } from "@/ValidationSchema/authSchema";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { AppDispatch } from "@/store";
import z from "zod";
import toast from "react-hot-toast";
import { login, useLoginUserMutation } from "@/features/authSlice";
import { ExtendedFetchBaseQueryError } from "@/types";
import { setCookieToken } from "@/utils";
import SessionStorageService from "@/utils/SessionStorage";

const Page = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  const form = useForm<z.infer<typeof loginFormSchema>>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = form;

  const [loginUser, { isLoading, error, data, isSuccess }] =
    useLoginUserMutation();

  const onSubmit = async (values: z.infer<typeof loginFormSchema>) => {
    await loginUser(values);
  };

  useEffect(() => {
    if (error) {
      toast.error((error as ExtendedFetchBaseQueryError)?.data?.message);
    }
  }, [error]);

  useEffect(() => {
    if (isSuccess) {
      toast.success("Login successful");

      dispatch(login(data));
      setCookieToken(data);
      SessionStorageService.setUser("app-token", data.token);
      SessionStorageService.setItem("user-email", form.getValues("email"));
      router.push("/verify-otp");
    }
  }, [isSuccess]);

  return (
    <div className="flex min-h-screen w-full gradient__bg flex-col justify-center px-20 py-10">
      <div className="flex items-center justify-between gap-10">
        {/* Logo and Title */}
        <div className="w-1/2 flex items-center justify-center h-[150px] text-white">
          <p className="text-6xl w-1/5">
            Light <span className="font-bold">Weight</span>{" "}
          </p>
          <div className="flex flex-col items-start h-full">
            <Image src={lightweightLogo} alt="logo" />
          </div>
        </div>

        {/* Login Card */}
        <div className="flex flex-col p-10 bg-white w-2/5 rounded-2xl">
          <div className="w-11/12">
            <p className="text-[#8A9094]">Welcome to Lightweight</p>
            <p className="font-bold text-[40px] text-[#3F3F3F]">
              Login into your account
            </p>

            {/* New ShadCN Field API */}
            <form onSubmit={handleSubmit(onSubmit)} className="mt-6">
              <FieldSet className="space-y-5">
                {/* Email */}
                <Field className="-my-2.5">
                  <FieldLabel className="text-[#8A9094]">
                    Email Address or Phone Number
                  </FieldLabel>

                  <Input
                    className="py-5.5 rounded-xl"
                    placeholder="Enter Email or Phone Number"
                    {...register("email")}
                  />

                  {errors.email && (
                    <p className="text-red-500 text-sm">
                      {errors.email.message}
                    </p>
                  )}
                </Field>

                {/* PIN */}
                <Field className="">
                  <FieldLabel className="text-[#8A9094]">PIN</FieldLabel>

                  <Input
                    type="password"
                    className="py-5.5 rounded-xl"
                    placeholder="******"
                    {...register("password")}
                  />

                  {errors.password && (
                    <p className="text-red-500 text-sm">
                      {errors.password.message}
                    </p>
                  )}
                </Field>
              </FieldSet>

              <Button
                type="submit"
                className="w-full hover:text-white button__bg py-5.5 text-white mt-4"
              >
                {isLoading ? "Logging in..." : "Login"}
              </Button>
            </form>

            <p className="text-[#8A9094] font-light mt-2">
              Don't have an account?{" "}
              <Link className="underline" href="/register">
                Register
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
