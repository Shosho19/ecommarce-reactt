'use client';
import {useState} from 'react';
export default function Photo({src,alt,priority=false,className=''}:{src?:string;alt:string;priority?:boolean;className?:string}){
 const [failedSrc,setFailedSrc]=useState<string|undefined>();
 const resolved=!src||failedSrc===src?'/placeholder.svg':src;
 return <img className={className} src={resolved} alt={alt} loading={priority?'eager':'lazy'} fetchPriority={priority?'high':'auto'} decoding="async" onError={()=>{if(resolved!=='/placeholder.svg')setFailedSrc(src)}}/>;
}
