'use server';
import {api} from '@/lib/api';import {privateSession} from '@/lib/auth';import {registerSchema,forgotSchema,codeSchema,resetSchema,changeSchema} from '@/lib/schemas';import type {ActionResult} from '@/lib/types';import type {ZodType} from 'zod';
async function submit(schema:ZodType,input:unknown,path:string,method:string,token?:string,omit:string[]=[]):Promise<ActionResult>{const parsed=schema.safeParse(input);if(!parsed.success)return {ok:false,message:parsed.error.issues[0].message};try{const body=Object.fromEntries(Object.entries(parsed.data as Record<string,unknown>).filter(([key])=>!omit.includes(key)));await api(path,{method,body,token});return {ok:true,message:'Request completed successfully.'};}catch(e){return {ok:false,message:e instanceof Error?e.message:'Please try again.'}}}
export async function registerAccount(input:unknown){return submit(registerSchema,input,'/auth/signup','POST')}
export async function sendResetCode(input:unknown){return submit(forgotSchema,input,'/auth/forgotPasswords','POST')}
export async function verifyResetCode(input:unknown){return submit(codeSchema,input,'/auth/verifyResetCode','POST')}
export async function resetPassword(input:unknown){return submit(resetSchema,input,'/auth/resetPassword','PUT',undefined,['confirmPassword'])}
export async function changePassword(input:unknown){const s=await privateSession();if(!s)return {ok:false,message:'Please sign in again.'} as const;return submit(changeSchema,input,'/users/changeMyPassword','PUT',s.token)}
