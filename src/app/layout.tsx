import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { trTR } from "@clerk/localizations";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sigue Learn — İspanyolca Öğren",
  description: "SRS destekli premium İspanyolca öğrenme platformu",
};

const clerkAppearance = {
  variables: {
    colorBackground: "#F4F1EA",
    colorInputBackground: "#FAFAF7",
    colorInputText: "#1A1A1A",
    colorText: "#1A1A1A",
    colorTextSecondary: "#4A4A4A",
    colorPrimary: "#E2725B",
    colorDanger: "#C5503A",
    colorSuccess: "#1A1A1A",
    colorNeutral: "#1A1A1A",
    colorShimmer: "#E8E3D8",
    borderRadius: "4px",
    fontFamily: "'Montserrat', system-ui, sans-serif",
    fontFamilyButtons: "'Montserrat', system-ui, sans-serif",
    fontSize: "14px",
    fontWeight: {
      normal: 400,
      medium: 500,
      bold: 600,
    },
    spacingUnit: "18px",
  },
  elements: {
    card: {
      backgroundColor: "#FAFAF7",
      border: "1px solid rgba(26,26,26,0.1)",
      borderRadius: "4px",
      boxShadow: "none",
    },
    headerTitle: {
      fontFamily: "'Cormorant Garamond', Georgia, serif",
      fontSize: "2rem",
      fontWeight: "400",
      letterSpacing: "-0.01em",
      color: "#1A1A1A",
    },
    headerSubtitle: {
      fontFamily: "'Montserrat', system-ui, sans-serif",
      fontSize: "13px",
      color: "#4A4A4A",
    },
    formButtonPrimary: {
      backgroundColor: "#E2725B",
      borderRadius: "4px",
      fontFamily: "'Montserrat', system-ui, sans-serif",
      fontWeight: "500",
      fontSize: "13px",
      letterSpacing: "0.04em",
      textTransform: "uppercase",
      "&:hover": { backgroundColor: "#C5503A" },
      "&:active": { backgroundColor: "#C5503A" },
    },
    formFieldInput: {
      backgroundColor: "#FAFAF7",
      border: "1px solid #E8E3D8",
      borderRadius: "4px",
      fontFamily: "'Montserrat', system-ui, sans-serif",
      fontSize: "14px",
      color: "#1A1A1A",
      "&:focus": { borderColor: "#E2725B", boxShadow: "none", outline: "none" },
    },
    formFieldLabel: {
      fontFamily: "'Montserrat', system-ui, sans-serif",
      fontSize: "11px",
      fontWeight: "500",
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      color: "#8A8A8A",
    },
    footerActionLink: {
      color: "#E2725B",
      "&:hover": { color: "#C5503A" },
    },
    identityPreviewText: {
      color: "#1A1A1A",
    },
    dividerLine: {
      backgroundColor: "#E8E3D8",
    },
    dividerText: {
      color: "#8A8A8A",
      fontSize: "11px",
      letterSpacing: "0.06em",
    },
    socialButtonsBlockButton: {
      backgroundColor: "#FAFAF7",
      border: "1px solid #E8E3D8",
      borderRadius: "4px",
      color: "#1A1A1A",
      "&:hover": { backgroundColor: "#F4F1EA", borderColor: "#8A8A8A" },
    },
    alertText: {
      fontSize: "13px",
    },
    rootBox: {
      width: "100%",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      localization={trTR}
      appearance={clerkAppearance}
      signInFallbackRedirectUrl="/dashboard"
      signUpFallbackRedirectUrl="/dashboard"
    >
      <html lang="tr">
        <body className="bg-sand text-charcoal antialiased">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
