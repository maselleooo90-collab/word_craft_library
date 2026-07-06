import { Bebas_Neue, Oswald, Anton, Inter, Poppins, Roboto } from 'next/font/google';
import "./globals.css";
import Navbar from './components/Navbar';

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-poppins',
});

// Initialize Roboto (Requires explicit weights)
const roboto = Roboto({
  weight: ['300', '400', '500', '700'],
  subsets: ['latin'],
  variable: '--font-roboto',
});

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});


const bebasNeue = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas', 
});

const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-oswald',
});

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
});
export const metadata = {
  title: "Ward Craft",
  description: "A simple word craft library application and landing page to help you find the right books summary and audio book.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en">
      <body className={`${bebasNeue.variable} ${oswald.variable} ${anton.variable} ${inter.variable} ${poppins.variable} ${roboto.variable} bg-bhbg`}>
        <main className='min-h-[calc(100vh-80px)]'>
          <Navbar />
        {children}
        </main>
        </body>
    </html>
  );
}
