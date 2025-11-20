"use client";
import Image from "next/image";
import lightweightLogo from "@/public/assets/logo.svg";
import { Field, FieldGroup, FieldLabel, FieldSet } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import { useEffect, useState } from "react";
import { ExtendedFetchBaseQueryError } from "@/types";
import SessionStorageService from "@/utils/SessionStorage";
import toast from "react-hot-toast";

import { otpSchema } from "@/ValidationSchema/authSchema";
import z from "zod";

import { useRouter } from "next/navigation";
import { useVerifiyAccountOTPMutation } from "@/features/authSlice";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { REGEXP_ONLY_DIGITS } from "input-otp";
import Link from "next/link";

const page = () => {
  const router = useRouter();

  const form = useForm<z.infer<typeof otpSchema>>({
    resolver: zodResolver(otpSchema),
    defaultValues: {
      verificationCode: "",
    },
  });
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors },
  } = form;

  const email = SessionStorageService.getItem("user-email");

  const [verifyAccount, { isLoading, error, data, isSuccess }] =
    useVerifiyAccountOTPMutation();
  const [otp, setOtp] = useState("");

  const onSubmit = async (values: z.infer<typeof otpSchema>) => {
    const payload = {
      verificationCode: values.verificationCode,
      email,
    };

    await verifyAccount(payload);

    SessionStorageService.setItem("user-forg-det", JSON.stringify(payload));
  };

  useEffect(() => {
    if (error) {
      console.log(error);
      toast.error((error as ExtendedFetchBaseQueryError)?.data as any);
    }
  }, [error]);

  useEffect(() => {
    if (isSuccess) {
      toast.success("Verified successfully");
      router.push("/login");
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
              Verify your account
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
                    value={otp}
                    pattern={REGEXP_ONLY_DIGITS}
                    onChange={(val) => {
                      setOtp(val);
                      setValue("verificationCode", val);
                    }}
                    className="w-full mt-4"
                  >
                    <InputOTPGroup className="flex gap-3 justify-between w-full">
                      {[...Array(6)].map((_, i) => (
                        <InputOTPSlot
                          key={i}
                          index={i}
                          className="bg-white text-[#3F3F3F] h-[60px] w-[60px] rounded-[12px] border border-[#A09D9D] text-[28px] ring-[#3F3F3F] focus-visible:ring-[1px] focus-visible:ring-offset-0 font-bold"
                        />
                      ))}
                    </InputOTPGroup>
                  </InputOTP>

                  {errors.verificationCode && (
                    <p className="text-red-500 text-sm mt-2">
                      {errors.verificationCode.message}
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
              <Link className="underline" href="/register">
                Go back to Register Page
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
