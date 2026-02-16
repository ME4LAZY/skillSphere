import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import client from "../../api/client.js";

const initialState = {
  profiles: [],
  myProfile: null,
  error: null
};

export const fetchHRProfiles = createAsyncThunk("hr/fetchAll", async (_, thunkAPI) => {
  try {
    const { data } = await client.get("/hr");
    return data.profiles;
  } catch (e) {
    return thunkAPI.rejectWithValue("Failed to load HR profiles");
  }
});

export const fetchMyHRProfile = createAsyncThunk("hr/fetchMe", async (_, thunkAPI) => {
  try {
    const { data } = await client.get("/hr/me");
    return data.profile;
  } catch (e) {
    return thunkAPI.rejectWithValue("Failed to load my HR profile");
  }
});

export const upsertMyHRProfile = createAsyncThunk("hr/upsertMe", async (payload, thunkAPI) => {
  try {
    const { data } = await client.put("/hr/me", payload);
    return data.profile;
  } catch (e) {
    return thunkAPI.rejectWithValue("Failed to save HR profile");
  }
});

const hrSlice = createSlice({
  name: "hr",
  initialState,
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchHRProfiles.fulfilled, (s, a) => {
      s.profiles = a.payload;
    })
      .addCase(fetchMyHRProfile.fulfilled, (s, a) => {
        s.myProfile = a.payload;
      })
      .addCase(upsertMyHRProfile.fulfilled, (s, a) => {
        s.myProfile = a.payload;
      });
  }
});

export default hrSlice.reducer;
