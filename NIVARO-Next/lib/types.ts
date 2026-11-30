export interface Taxonomy { _id:string; name:string; image:string; slug?:string }
export interface Product { _id:string; id?:string; title:string; description?:string; price:number; priceAfterDiscount?:number; imageCover:string; images?:string[]; category?:Taxonomy; brand?:Taxonomy; ratingsAverage?:number; ratingsQuantity?:number; quantity?:number; sold?:number }
export interface CartItem { _id:string; count:number; price:number; product:Product }
export interface Cart { _id:string; products:CartItem[]; totalCartPrice:number }
export interface Order { _id:string; id?:number; createdAt:string; totalOrderPrice:number; isPaid:boolean; isDelivered:boolean; paymentMethodType:string; cartItems:CartItem[]; shippingAddress?:{city:string;details:string;phone:string} }
export interface Shipping { details:string; phone:string; city:string }
export type ActionResult = {ok:true; message:string; url?:string} | {ok:false; message:string};
export const money=(value:number)=>`EGP ${Number(value || 0).toLocaleString('en-EG',{maximumFractionDigits:2})}`;
export const priceOf=(p:Product)=>p.priceAfterDiscount && p.priceAfterDiscount < p.price ? p.priceAfterDiscount : p.price;
