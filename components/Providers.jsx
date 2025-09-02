'use client'

import { AppContextProvider } from "@/context/AppContext";
import { CartProvider } from "@/context/CartContext";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "react-hot-toast";

export default function Providers({ children }) {
  return (
    <>
      <Toaster position="top-center" />
      <ClerkProvider 
        publishableKey={process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY}
      >
        <AppContextProvider>
          <CartProvider>
          {children}
          </CartProvider>
        </AppContextProvider>
      </ClerkProvider>
    </>
  );
}
