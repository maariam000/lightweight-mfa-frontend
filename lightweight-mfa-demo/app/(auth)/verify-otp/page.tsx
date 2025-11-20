"use client";

import Image from "next/image";
import lightweightLogo from "@/public/assets/logo.svg";

import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Button } from "@/components/ui/button";

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import toast from "react-hot-toast";
import { useEffect, useState } from "react";

import z from "zod";
import { loginOtpSchema } from "@/ValidationSchema/authSchema";

import SessionStorageService from "@/utils/SessionStorage";
import { ExtendedFetchBaseQueryError } from "@/types";

import { useSearchParams, useRouter } from "next/navigation";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useVerifyLoginOTPMutation } from "@/features/authSlice";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import Link from "next/link";

const Page = () => {
  const router = useRouter();

  const [otp, setOtp] = useState("");

  const form = useForm<z.infer<typeof loginOtpSchema>>({
    resolver: zodResolver(loginOtpSchema),
    defaultValues: {
      loginOtp: "",
    },
  });

  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = form;

  const [verifyOtp, { isLoading, error, data, isSuccess }] =
    useVerifyLoginOTPMutation();
  const email = SessionStorageService.getItem("user-email");

  const onSubmit = async (values: z.infer<typeof loginOtpSchema>) => {
    const payload = { loginOtp: values.loginOtp, email };
    await verifyOtp(payload);
  };

  useEffect(() => {
    if (error) {
      toast.error((error as ExtendedFetchBaseQueryError)?.data?.message);
    }
  }, [error]);

  useEffect(() => {
    if (isSuccess) {
      toast.success("Verified successfully");

      router.push("/");
    }
  }, [isSuccess]);

  return (
    <div className="flex min-h-screen w-full gradient__bg flex-col justify-center px-20 py-10">
      <div className="flex items-center justify-between gap-10">
        {/* Left side */}
        <div className="w-1/2 flex items-center justify-center h-[150px] text-white">
          <p className="text-6xl w-1/5">
            Light <span className="font-bold">Weight</span>
          </p>
          <div className="flex flex-col items-start h-full">
            <Image src={lightweightLogo} alt="logo" />
          </div>
        </div>

        {/* Card */}
        <div className="flex flex-col p-10 bg-white w-2/5 rounded-2xl py-4">
          <div className="w-11/12">
            <p className="text-[#8A9094]">Welcome to Lightweight</p>

            <p className="font-bold text-[40px] text-[#3F3F3F]">
              Login into your account
            </p>

            <form onSubmit={handleSubmit(onSubmit)} className="w-full mt-4">
              <FieldSet className="my-4">
                <FieldGroup>
                  {/* OTP Label */}
                  <Field>
                    <FieldLabel className="text-[#8A9094]">
                      Authentication Code
                    </FieldLabel>
                  </Field>

                  {/* OTP Input */}
                  <InputOTP
                    maxLength={6}
                    pattern={REGEXP_ONLY_DIGITS}
                    value={otp}
                    onChange={(val) => {
                      setOtp(val);
                      setValue("loginOtp", val);
                    }}
                    className="w-full mt-4"
                  >
                    <InputOTPGroup className="flex gap-3 justify-between w-full">
                      {[...Array(6)].map((_, i) => (
                        <InputOTPSlot
                          key={i}
                          index={i}
                          className="bg-white text-[#3F3F3F] h-[60px] w-[60px] rounded-[12px] border border-[#A09D9D] text-[28px] ring-[#3F3F3F] focus-visible:ring-[1px] focus-visible:ring-offset-0 font-bold"
                          {...register("loginOtp")}
                        />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>

                  {errors.loginOtp && (
                    <p className="text-red-500 text-sm mt-2">
                      {errors.loginOtp.message}
                    </p>
                  )}
                </FieldGroup>
              </FieldSet>

              <Button
                type="submit"
                className="w-full hover:text-white mt-4 button__bg py-5.5 text-white"
              >
                {isLoading ? "Verifying..." : "Submit"}
              </Button>
            </form>
            <p className="text-[#8A9094] font-light mt-2">
              <Link className="underline" href="/login">
                Go back to Login Page
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
