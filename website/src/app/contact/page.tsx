import React from "react";
import { Metadata } from "next";
import ContactClient from "./ContactClient";

export const metadata: Metadata = {
  title: "Contact Us & Support - Jaipur Ride Metro Guide",
  description: "Get in touch with the Jaipur Ride team. Submit inquiries, report bugs, ask Jaipur Metro transit questions, or reach our developer helpline directly.",
  keywords: [
    "contact jaipur ride",
    "jaipur metro helpline",
    "jaipur metro support",
    "jaipur ride feedback",
    "jaipur metro customer care"
  ],
  alternates: {
    canonical: "https://jaipurride.vercel.app/contact"
  }
};

export default function ContactPage() {
  return <ContactClient />;
}
