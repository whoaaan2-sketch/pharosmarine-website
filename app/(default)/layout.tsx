import type { Metadata } from 'next';
import '../globals.css';
export const metadata: Metadata = {title:'파로스마린 | 차세대 해양 추진 솔루션',description:'림구동, 전기 선외기, 수소연료전지 선외기. 기존 선박의 미래를 만드는 파로스마린.'};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) { return <html lang="ko"><body>{children}</body></html>; }
