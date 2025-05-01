import '../styles/globals.css';
import { Footer } from '../components/footer';
import Header from '../components/header'; // Adjust the import path as needed

export const metadata = {
    title: {
        template: '%s | Netlify',
        default: 'Huge Bargains UK'
    }
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <head>
                <link rel="icon" href="/favicon.svg" sizes="any" />
            </head>
            <body>
                <div id="root"></div>
                <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
                    <Header />
                    <div className="grow">{children}</div>
                    <Footer />
                </div>
            </body>
        </html>
    );
}
