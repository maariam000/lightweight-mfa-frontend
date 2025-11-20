import { SerializedError } from "@reduxjs/toolkit";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";
import { AxiosRequestConfig, AxiosRequestHeaders } from "axios";
import exp from "constants";
import { LucideIcon } from "lucide-react";
import { StaticImageData } from "next/image";
import { string } from "zod";

export interface AxiosInternalConfig<D = any> extends AxiosRequestConfig<D> {
  headers: AxiosRequestHeaders;
  _retry: boolean;
}

export interface ResponseData {
  message: string;
  status: string;
}

export type ExtendedFetchBaseQueryError = {
  data: ResponseData;
  status: number | string;
};

export interface UserDetails {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone_number: string;
  email_verified: string;
}
