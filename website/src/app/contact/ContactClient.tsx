"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as zod from "zod";
import { useLanguage } from "@/context/LanguageContext";
import { Mail, CheckCircle, MessageSquare, AlertTriangle, Lightbulb, Globe, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const feedbackSchema = zod.object({
  name: zod.string().min(2, "Name must be at least 2 characters long"),
  email: zod.string().email("Please enter a valid email address"),
  feedbackType: zod.enum(["bug", "feature", "inquiry"]),
  message: zod.string().min(10, "Message must be at least 10 characters long"),
});

type FeedbackFormValues = zod.infer<typeof feedbackSchema>;

export default function ContactClient() {
  const { t, language } = useLanguage();
  const isEn = language === "en";
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FeedbackFormValues>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      name: "",
      email: "",
      feedbackType: "inquiry",
      message: "",
    },
  });

  const onSubmit = async (data: FeedbackFormValues) => {
    setSubmitError(null);
    try {
      const formUrl = "https://docs.google.com/forms/d/e/1FAIpQLSeOctJoiOgVLzt18pNkMihlSjO1BxUKsq40Nqxsr6zc-QOvlg/formResponse";
      const formData = new URLSearchParams();
      
      formData.append("entry.1365438817", data.name);
      formData.append("entry.2038720898", data.email);
      
      let mappedType = "Inquiry";
      if (data.feedbackType === "bug") mappedType = "Bug Report";
      if (data.feedbackType === "feature") mappedType = "Feature Request";
      formData.append("entry.1323163345", mappedType);
      
      formData.append("entry.278843534", data.message);

      const requests = [
        fetch(formUrl, {
          method: "POST",
          mode: "no-cors",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: formData.toString(),
        })
      ];

      const scriptUrl = process.env.NEXT_PUBLIC_GOOGLE_SHEET_WEBAPP_URL;
      if (scriptUrl) {
        requests.push(
          fetch(scriptUrl, {
            method: "POST",
            mode: "no-cors",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              name: data.name,
              email: data.email,
              feedbackType: mappedType,
              message: data.message,
              timestamp: new Date().toISOString(),
              spreadsheetId: "1iW0u7JWi_O0TYaHu4PzWBIp7BXPYjd6qxBbaaTQs_nI"
            }),
          })
        );
      }

      await Promise.allSettled(requests);

      setIsSubmitted(true);
      reset();
    } catch (err) {
      console.error("Form submission failed:", err);
      setSubmitError(isEn ? "Failed to submit feedback. Please check your internet connection and try again." : "फीडबैक सबमिट करने में विफल। कृपया अपना इंटरनेट कनेक्शन जांचें और पुनः प्रयास करें।");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 overflow-x-hidden w-full">
      {/* 1. TEXT INFO COL */}
      <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
        <div className="space-y-6">
          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-foreground tracking-tight leading-tight">
            {t("contactTitle")}
          </h1>
          <p className="text-sm sm:text-lg text-foreground/75 leading-relaxed">
            {t("contactSubtitle")}
          </p>
        </div>

        {/* Contact list channels (Clickable Email) */}
        <div className="space-y-4 pt-2">

          {/* Clickable Email Inquiry */}
          <div className="flex items-center space-x-4 p-4 bg-white dark:bg-navy-dark border border-light-border dark:border-navy-border/40 rounded-2xl shadow-sm hover:border-brand-pink/50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-brand-pink/10 flex items-center justify-center text-brand-pink shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-foreground/50 font-bold uppercase tracking-wider">
                {isEn ? "Email Inquiry" : "ईमेल पूछताछ"}
              </p>
              <a href="mailto:tusharjaincontact09@gmail.com" className="text-sm font-semibold text-foreground hover:text-brand-pink transition-colors truncate block">
                tusharjaincontact09@gmail.com
              </a>
            </div>
          </div>

          {/* Website Contact */}
          <div className="flex items-center space-x-4 p-4 bg-white dark:bg-navy-dark border border-light-border dark:border-navy-border/40 rounded-2xl shadow-sm hover:border-brand-pink/50 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-brand-pink/10 flex items-center justify-center text-brand-pink shrink-0">
              <Globe className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-foreground/50 font-bold uppercase tracking-wider">
                {isEn ? "Developer Contact" : "डेवलपर वेबसाइट"}
              </p>
              <a href="https://tusharjain.in/contact" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-foreground hover:text-brand-pink transition-colors truncate block">
                tusharjain.in/contact
              </a>
            </div>
          </div>
        </div>

        <div className="text-xs text-foreground/50 leading-relaxed">
          {isEn
            ? "Our development team reviews feedback tickets within 48 business hours. Senders will receive email status alerts when tickets update."
            : "हमारी टीम 48 घंटों के भीतर फीडबैक की समीक्षा करती है। टिकट अपडेट होने पर आपको ईमेल पर सूचना प्राप्त होगी।"}
        </div>
      </div>

      {/* 2. FORM INTERACTIVE COL */}
      <div className="lg:col-span-7">
        <div className="bg-white dark:bg-navy-dark rounded-3xl p-6 lg:p-8 border border-light-border dark:border-navy-border/40 shadow-xl shadow-slate-200/50 dark:shadow-none relative min-h-120">
          
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit(onSubmit)}
                className="space-y-6"
                noValidate
              >
                {/* Global Submission Error Message */}
                {submitError && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center space-x-3 text-red-600 dark:text-red-400 text-xs font-semibold"
                  >
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>{submitError}</span>
                  </motion.div>
                )}

                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground/70">{t("formName")}</label>
                  <input
                    type="text"
                    {...register("name")}
                    placeholder={isEn ? "Enter your full name" : "अपना पूरा नाम दर्ज करें"}
                    className={`w-full px-4 py-3 bg-light-accent dark:bg-navy-card border rounded-xl text-sm focus:outline-none focus:border-brand-pink transition-colors text-foreground ${
                      errors.name ? "border-red-500 focus:border-red-500" : "border-light-border dark:border-navy-border/40"
                    }`}
                  />
                  {errors.name && (
                    <motion.p
                      initial={{ opacity: 0, y: -2 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-red-500 font-bold flex items-center space-x-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.name.message}</span>
                    </motion.p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground/70">{t("formEmail")}</label>
                  <input
                    type="email"
                    {...register("email")}
                    placeholder={isEn ? "yourname@example.com" : "आपका_ईमेल@example.com"}
                    className={`w-full px-4 py-3 bg-light-accent dark:bg-navy-card border rounded-xl text-sm focus:outline-none focus:border-brand-pink transition-colors text-foreground ${
                      errors.email ? "border-red-500 focus:border-red-500" : "border-light-border dark:border-navy-border/40"
                    }`}
                  />
                  {errors.email && (
                    <motion.p
                      initial={{ opacity: 0, y: -2 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-red-500 font-bold flex items-center space-x-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email.message}</span>
                    </motion.p>
                  )}
                </div>

                {/* Feedback Type */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground/70">{t("formType")}</label>
                  <div className="grid grid-cols-3 gap-2">
                    <label className="cursor-pointer">
                      <input
                        type="radio"
                        value="inquiry"
                        {...register("feedbackType")}
                        className="peer sr-only"
                      />
                      <span className="flex flex-col items-center justify-center p-3 rounded-xl border border-light-border dark:border-navy-border/40 bg-light-accent dark:bg-navy-card peer-checked:border-brand-pink peer-checked:bg-brand-pink/15 peer-checked:text-brand-pink transition-all text-xs font-semibold">
                        <MessageSquare className="w-4 h-4 mb-1" />
                        <span>{isEn ? "Inquiry" : "पूछताछ"}</span>
                      </span>
                    </label>

                    <label className="cursor-pointer">
                      <input
                        type="radio"
                        value="bug"
                        {...register("feedbackType")}
                        className="peer sr-only"
                      />
                      <span className="flex flex-col items-center justify-center p-3 rounded-xl border border-light-border dark:border-navy-border/40 bg-light-accent dark:bg-navy-card peer-checked:border-brand-pink peer-checked:bg-brand-pink/15 peer-checked:text-brand-pink transition-all text-xs font-semibold">
                        <AlertTriangle className="w-4 h-4 mb-1" />
                        <span>{isEn ? "Bug Report" : "बग रिपोर्ट"}</span>
                      </span>
                    </label>

                    <label className="cursor-pointer">
                      <input
                        type="radio"
                        value="feature"
                        {...register("feedbackType")}
                        className="peer sr-only"
                      />
                      <span className="flex flex-col items-center justify-center p-3 rounded-xl border border-light-border dark:border-navy-border/40 bg-light-accent dark:bg-navy-card peer-checked:border-brand-pink peer-checked:bg-brand-pink/15 peer-checked:text-brand-pink transition-all text-xs font-semibold">
                        <Lightbulb className="w-4 h-4 mb-1" />
                        <span>{isEn ? "Feature Request" : "सुझाव"}</span>
                      </span>
                    </label>
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground/70">{t("formMessage")}</label>
                  <textarea
                    rows={4}
                    {...register("message")}
                    placeholder={isEn ? "Please describe your question, issue, or feature request in detail..." : "कृपया अपने प्रश्न, समस्या या सुझाव का विवरण लिखें..."}
                    className={`w-full px-4 py-3 bg-light-accent dark:bg-navy-card border rounded-xl text-sm focus:outline-none focus:border-brand-pink transition-colors text-foreground ${
                      errors.message ? "border-red-500 focus:border-red-500" : "border-light-border dark:border-navy-border/40"
                    }`}
                  />
                  {errors.message && (
                    <motion.p
                      initial={{ opacity: 0, y: -2 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-red-500 font-bold flex items-center space-x-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.message.message}</span>
                    </motion.p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-brand-pink hover:bg-brand-pink-dark active:scale-[0.99] text-white rounded-xl text-sm font-bold shadow-md shadow-brand-pink/20 hover:scale-[1.01] disabled:opacity-75 disabled:pointer-events-none transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <span className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin"></span>
                      <span>{isEn ? "Submitting..." : "सबमिट हो रहा है..."}</span>
                    </>
                  ) : (
                    <span>{t("btnSubmit")}</span>
                  )}
                </button>
              </motion.form>
            ) : (
              /* Success Message Banner */
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center p-6 sm:p-10 space-y-6 min-h-110"
              >
                <div className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center text-emerald-500 shadow-inner">
                  <CheckCircle className="w-9 h-9" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading font-extrabold text-2xl text-foreground">
                    {t("formSubmitSuccess")}
                  </h3>
                  <p className="text-sm text-foreground/70 max-w-md mx-auto leading-relaxed">
                    {isEn
                      ? "Thank you for reaching out! We have successfully queued your message. Our transit support team will respond to your inquiry shortly."
                      : "संपर्क करने के लिए धन्यवाद! आपका संदेश सफलतापूर्वक भेज दिया गया है। हमारी टीम जल्द ही आपसे संपर्क करेगी।"}
                  </p>
                </div>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-3 bg-brand-pink hover:bg-brand-pink-dark text-white rounded-xl text-xs font-bold transition-all shadow-md shadow-brand-pink/20 hover:scale-105 active:scale-95 cursor-pointer"
                >
                  {isEn ? "Submit Another Feedback Ticket" : "एक और संदेश भेजें"}
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
