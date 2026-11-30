import 'server-only';
import type { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { getToken } from 'next-auth/jwt';
import { cache } from 'react';
import { headers } from 'next/headers';
import { NextRequest } from 'next/server';
import { api } from './api';
import { loginSchema } from './schemas';
export const authOptions:NextAuthOptions={
 secret:process.env.NEXTAUTH_SECRET,
 session:{strategy:'jwt',maxAge:24*60*60},pages:{signIn:'/login'},
 providers:[CredentialsProvider({name:'NIVARO account',credentials:{email:{label:'Email',type:'email'},password:{label:'Password',type:'password'}},async authorize(credentials){
  const input=loginSchema.safeParse(credentials);if(!input.success)return null;
  try{const result=await api<{user:{name:string;email:string;role?:string};token:string}>('/auth/signin',{method:'POST',body:input.data});
   const payload=JSON.parse(Buffer.from(result.token.split('.')[1],'base64url').toString('utf8')) as {id?:string;exp?:number};
   if(!payload.id||!result.token)return null;
   return {id:payload.id,name:result.user.name,email:result.user.email,routeToken:result.token,routeExpires:payload.exp};
  }catch{return null;}
 }})],
 callbacks:{async jwt({token,user}){if(user){token.routeToken=user.routeToken;token.routeExpires=user.routeExpires;token.userId=user.id;}return token},async session({session,token}){if(session.user)session.user.id=token.routeExpires&&token.routeExpires*1000<=Date.now()?'':token.userId ?? '';return session}}
};
// The Route bearer token remains inside the encrypted NextAuth JWT cookie;
// it is never included in the public /api/auth/session response.
export const privateSession=cache(async function privateSession(){const h=await headers();const req=new NextRequest(process.env.NEXTAUTH_URL||'http://localhost:3000',{headers:new Headers(h)});const jwt=await getToken({req,secret:process.env.NEXTAUTH_SECRET});if(!jwt?.routeToken||!jwt.userId||(jwt.routeExpires&&jwt.routeExpires*1000<=Date.now()))return null;return {token:jwt.routeToken,id:jwt.userId,name:jwt.name??'Customer'};});
