import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface User {
    id: number;
    username: string;
    email: string;
    name: string;
    image?: string;
}

const initialState = null as User | null;

const userSlice = createSlice({
    name: 'user',
    initialState,
    reducers: {
        setUser(_, action: PayloadAction<User>) {
            return action.payload;
        },
        clearUser() {
            return null;
        },
    },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;