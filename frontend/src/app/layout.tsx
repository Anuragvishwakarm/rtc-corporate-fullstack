import type {Metadata} from 'next';
import './globals.css';
import {Header,Footer} from '../components/site-shell';
export const metadata:Metadata={
 title:{default:'RTC Knowledge Services | Business Services, IT & AI',template:'%s | RTC Knowledge Services'},
 description:'Explore RTC Knowledge Services: admissions and accounting outsourcing, knowledge processes, expanding IT services and proposed Agentic AI solutions.',
 robots:{index:false,follow:false},
};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><Header/><main id="main-content">{children}</main><Footer/></body></html>}
