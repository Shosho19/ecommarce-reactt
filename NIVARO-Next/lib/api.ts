import 'server-only';
import type { Product, Taxonomy, Cart, Order } from './types';
const base=(process.env.ROUTE_API_URL || 'https://ecommerce.routemisr.com/api/v1').replace(/\/+$/, '');
export class ApiError extends Error {constructor(message:string,public status:number){super(message)}}
export async function api<T>(path:string, options:{method?:string;body?:unknown;token?:string;cache?:boolean}={}):Promise<T>{
 const {method='GET',body,token,cache=false}=options;
 let res: Response;
 try {res=await fetch(base+path,{method,headers:{Accept:'application/json',...(body!==undefined?{'Content-Type':'application/json'}:{}),...(token?{token}:{})},...(body!==undefined?{body:JSON.stringify(body)}:{}),...(cache&&method==='GET'&&!token?{next:{revalidate:120}}:{cache:'no-store'}),signal:AbortSignal.timeout(12000)});} catch {throw new ApiError('The store is temporarily unavailable. Please try again.',503);}
 const data=await res.json().catch(()=>null);
 if(!data)throw new ApiError('The store returned an invalid response.',res.ok?502:res.status);
 if(!res.ok||['fail','error'].includes(data.status))throw new ApiError(typeof data.message==='string'?data.message:'The request could not be completed.',res.status);
 return data as T;
}
export async function catalog<T>(path:string){const result=await api<{data:T}>(path,{cache:true});if(result.data==null)throw new ApiError('Catalog data is unavailable.',502);return result.data}
export const products=()=>catalog<Product[]>('/products?limit=100');
export const categories=()=>catalog<Taxonomy[]>('/categories?limit=100');
export const brands=()=>catalog<Taxonomy[]>('/brands?limit=100');
export const product=(id:string)=>catalog<Product>('/products/'+encodeURIComponent(id));
export const taxonomy=(kind:'categories'|'brands',id:string)=>catalog<Taxonomy>(`/${kind}/${encodeURIComponent(id)}`);
export const cart=(token:string)=>api<{data:Cart;numOfCartItems:number;cartId?:string}>('/cart',{token});
export const wishlist=async(token:string)=>(await api<{data:Product[]}>('/wishlist',{token})).data;
export const orders=(id:string,token:string)=>api<Order[]>('/orders/user/'+encodeURIComponent(id),{token});
