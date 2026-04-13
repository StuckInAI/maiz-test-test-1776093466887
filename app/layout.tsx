import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '../context/CartContext';
import { WishlistProvider } from '../context/WishlistContext';

export const metadata: Metadata = {
  title: 'Maiz - Discover Restaurants, Order Food, Reserve Tables',
  description: 'Find the best restaurants near you, order food online and reserve tables at Maiz.',
  keywords: 'restaurants, food ordering, table reservation, Islamabad',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <WishlistProvider>
            {children}
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
