import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ToasterProvider from "./components/ToasterProvider";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata = {
  title: "MentorLagbe | Smart Tuition & Mentorship Platform",
  description:
    "Connect with verified tutors for home and online tuition batches across Bangladesh, manage applications, and grow your learning.",
};

// Apply persisted theme before hydration to prevent light/dark flash
const themeScript = `try{var t=localStorage.getItem("mentorlagbe-theme");if(t==="mentorlagbe-dark"||t==="mentorlagbe-light"){document.documentElement.setAttribute("data-theme",t)}else if(window.matchMedia("(prefers-color-scheme: dark)").matches){document.documentElement.setAttribute("data-theme","mentorlagbe-dark")}}catch(e){}`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${dmSans.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body
        className="flex min-h-screen flex-col bg-base-200 text-base-content font-sans"
        suppressHydrationWarning
      >
        <Navbar />
        <main className="grow">{children}</main>
        <Footer />
        <ToasterProvider />
      </body>
    </html>
  );
}
