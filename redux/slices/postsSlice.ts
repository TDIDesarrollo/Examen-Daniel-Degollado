import { Post } from '@/business/models/Post';
import { createSlice, PayloadAction  } from '@reduxjs/toolkit'

interface PostsState {
  value: Post[];
}

const initialState: Post[] = [];

export const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    addPosts: (_state, action: PayloadAction<Post[]>) => {
      return action.payload;
    },
  },
});

export const { addPosts } = postsSlice.actions

export default postsSlice.reducer