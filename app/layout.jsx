import './globals.css';
import Shell from '../components/Shell';
export const metadata={title:{default:'System Design Handbook',template:'%s | System Design Handbook'},description:'A practical, original guide to high-level design, low-level design and system design interviews.'};
export default function RootLayout({children}){return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{__html:"try{const t=localStorage.getItem('sdh-theme');document.documentElement.dataset.theme=t|| (matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){}"}}/></head><body><Shell>{children}</Shell></body></html>}
