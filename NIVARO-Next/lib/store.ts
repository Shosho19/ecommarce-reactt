import 'server-only';import {privateSession} from './auth';import {wishlist} from './api';import {redirect} from 'next/navigation';
export async function requireSession(path:string){const s=await privateSession();if(!s)redirect('/login?next='+encodeURIComponent(path));return s}
export async function storeContext(){const s=await privateSession();if(!s)return {signedIn:false,wishes:[] as string[]};try{return {signedIn:true,wishes:(await wishlist(s.token)).map(p=>p._id)}}catch{return {signedIn:true,wishes:[] as string[]}}}
