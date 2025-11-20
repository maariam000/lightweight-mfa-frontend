import { ActionReducerMapBuilder } from "@reduxjs/toolkit";
import { getUserAsync, InitialState } from "./authSlice";
import { UserDetails } from "@/types";

const authBuilder = (builder: ActionReducerMapBuilder<InitialState>) =>
  builder
    // Get user
    .addCase(getUserAsync.pending, (state: InitialState) => {
      state.loading = true;
      state.authenticatedUser = {} as UserDetails;
    })
    .addCase(getUserAsync.fulfilled, (state, action) => {
      state.loading = false;
      state.authenticatedUser = action.payload?.payload?.user;
    })
    .addCase(getUserAsync.rejected, (state) => {
      state.loading = false;
      state.authenticatedUser = {} as UserDetails;
    });

export default authBuilder;
