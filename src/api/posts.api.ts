import { apiClient } from "./axios";

export interface Post {
    id: number;
    title: string;
    body: string;
    tags: string[];
    reactions: {
        likes: number;
        dislikes: number;
    };
    views: number;
    userId: number;
}

export interface Comment {
    id: number;
    body: string;
    postId: number;
    likes: number;
    user: {
        id: number;
        username: string;
        fullName: string;
    };
}

interface PostsResponse {
    posts: Post[];
    total: number;
    skip: number;
    limit: number;
}

interface CommentsResponse {
    comments: Comment[];
    total: number;
    skip: number;
    limit: number;
}

export const postsApi = {
    getPosts: async (limit: number = 10): Promise<Post[]> => {
        const response = await apiClient.get<PostsResponse>(`/posts?limit=${limit}`);
        return response.data.posts;
    },

    searchPosts: async (query: string): Promise<Post[]> => {
        if (!query.trim()) {
            const response = await apiClient.get<PostsResponse>('/posts?limit=100');
            return response.data.posts;
        }
        const response = await apiClient.get<PostsResponse>(`/posts/search?q=${encodeURIComponent(query)}`);
        return response.data.posts;
    },

    getPost: async (id: number): Promise<Post> => {
        const { data } = await apiClient.get<Post>(`/posts/${id}`);
        return data;
    },

    getComments: async (postId: number): Promise<Comment[]> => {
        const { data } = await apiClient.get<CommentsResponse>(`/comments/post/${postId}`);
        return data.comments;
    },
};

export const fetchPosts = postsApi.getPosts;