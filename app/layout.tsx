'use client'

import { Provider } from 'react-redux'
import { store } from '@/redux/stores/store';

import { Roboto } from 'next/font/google';

import "./globals.css";
import 'primereact/resources/themes/saga-blue/theme.css';  
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';

const roboto = Roboto({
  subsets: ['latin'],
  weight: ['400'], 
  variable: '--font-roboto',     
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${roboto.className} antialiased flex flex-row bg-[#1A1A1A]`}
      >
        <Provider store={store}>
          {children}
        </Provider>
      </body>
    </html>
  );
}
