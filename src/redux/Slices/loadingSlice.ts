import {createSlice} from "@reduxjs/toolkit";
export const loadingSlice = createSlice({
  name: "loader",
  initialState: {
    isLoading: false,
  },
  reducers: {
    showLoader: (state: any) => {
      state.isLoading = true;
    },
    hideLoader: (state: any) => {
      state.isLoading = false;
    },
  },
});
export const selectLoaderValue = (state: any) => {
  return state.loader.isLoading;
};
export const {showLoader, hideLoader} = loadingSlice.actions;
export default loadingSlice.reducer;
