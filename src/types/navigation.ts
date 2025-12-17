import { Href } from 'expo-router';

export type AppRoute = 
  | '/(auth)/welcome'
  | '/(auth)/login'
  | '/(auth)/register'
  | '/(auth)/pin-code'
  | '/(tabs)/home'
  | '/(tabs)/search_stack'
  | '/(tabs)/profile/language'
  | `/(tabs)/home/post/${number}`
  | `/(tabs)/search_stack/post/${number}`;

export const createRoute = (route: AppRoute): Href => route as Href;

export const routes = {
  auth: {
    welcome: '/(auth)/welcome' as const,
    login: '/(auth)/login' as const,
    register: '/(auth)/register' as const,
    pinCode: '/(auth)/pin-code' as const,
  },
  tabs: {
    home: '/(tabs)/home' as const,
    search: '/(tabs)/search_stack' as const,
    homePost: (id: number) => `/(tabs)/home/post/${id}` as const,
    searchPost: (id: number) => `/(tabs)/search_stack/post/${id}` as const,
  },
  profile: {
    language: '/(tabs)/profile/language' as const,
  },
} as const;
