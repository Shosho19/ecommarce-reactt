import type {Metadata} from 'next';import {Header,Footer} from '@/components/layout';import './globals.css';
export const metadata:Metadata={title:{default:'NIVARO — Good finds for real life',template:'%s | NIVARO'},description:'Discover fashion, technology and everyday essentials in one place.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><a href="#main" className="skip">Skip to content</a><Header/><main id="main" tabIndex={-1}>{children}</main><Footer/></body></html>}
