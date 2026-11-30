import type { DefaultSession } from 'next-auth';
declare module 'next-auth' {interface User {routeToken?:string;routeExpires?:number} interface Session {user: {id:string}&DefaultSession['user']}}
declare module 'next-auth/jwt' {interface JWT {routeToken?:string;routeExpires?:number;userId?:string}}
