"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useLang } from "@/contexts/LangContext";

const FAQ_LIST = [
    {
      faq_q: "What is SeniorLink?",
      faq_a: "SeniorLink is the first marketplace in Poland focused entirely on services and institutions supporting senior citizens. We bring together care homes, caregivers, nurses, senior product stores, medical transport, and social institutions — all in one platform."
    },
    {
      faq_q: "How do I find care services for my loved one?",
      faq_a: "Use our search tool to browse verified care homes, caregivers, nurses, and more. Filter by location, price, specialization, and availability to find the best match for your needs."
    },
    {
      faq_q: "How can I add my care service or business to SeniorLink?",
      faq_a: "Click on 'Add your listing' and select the type of service you want to list. Fill out the required information and submit your profile. Our team will review your submission before publishing."
    },
    {
      faq_q: "Are the profiles and reviews on SeniorLink verified?",
      faq_a: "Yes, we ensure all caregivers, care homes, and facilities are properly vetted. Reviews are submitted by real families and seniors to help you make informed choices."
    },
    {
      faq_q: "Is SeniorLink free to use?",
      faq_a: "Browsing and searching for care services is free for families and seniors. Some advanced features for providers may require a subscription."
    },
    {
      faq_q: "How do I contact a care provider or facility?",
      faq_a: "Each profile includes contact information such as phone number, email, and location. You can also send a message directly through our platform."
    },
    {
      faq_q: "What types of listings can I add?",
      faq_a: "You can add listings for care homes, caregivers, nurses, senior stores, medical transport, volunteers, and public institutions supporting seniors."
    },
    {
      faq_q: "How do I know if a provider is available?",
      faq_a: "Provider profiles display their current availability and you can filter search results by availability to find someone who fits your schedule."
    },
    {
      faq_q: "How do I leave a review for a service?",
      faq_a: "After using a service, go to the provider's profile and click on 'Add Review'. Share your experience to help others make informed decisions."
    },
    {
      faq_q: "What should I do if I need urgent assistance?",
      faq_a: "If you need immediate help, use the 'Call Now' feature to speak with our care specialists, available 24/7."
    }
  ];

// Example: Add these to your messages object
// "faq_q1": "What is SeniorLink?",
// "faq_a1": "SeniorLink is the first marketplace in Poland focused entirely on services and institutions supporting senior citizens...",
// "faq_q2": "How do I find a caregiver or care home?",
// "faq_a2": "Use our search tool to browse verified caregivers, care homes, and more. Filter by location, price, and specialization.",
// "faq_q3": "How do I add my listing?",
// "faq_a3": "Click 'Add your listing' and fill out the form. Our team will review your submission before publishing.",

const FAQComponent = () => {
  const { messages } = useLang();
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (idx) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  // Animation variants
  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen">

      {/* FAQ Section */}
      <section className="container mx-auto px-4 py-12 max-w-4xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeIn}
          className="space-y-6"
        >
          {FAQ_LIST.map((item, idx) => (
            <div
              key={item.faq_q}
              className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-100 dark:border-gray-700"
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                onClick={() => handleToggle(idx)}
                aria-expanded={openIndex === idx}
                aria-controls={`faq-panel-${idx}`}
              >
                <span className="text-lg font-medium text-gray-800">
                  {item.faq_q}
                </span>
                <ChevronDown
                  className={`h-5 w-5 text-[#206645] dark:text-[#3b9ede] transition-transform ${
                    openIndex === idx ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {openIndex === idx && (
                  <motion.div
                    id={`faq-panel-${idx}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden px-5"
                    aria-hidden={openIndex !== idx}
                  >
                    <div className="py-4 text-gray-700 dark:text-gray-300">
                      {item.faq_a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </section>
    </div>
  );
};

export default FAQComponent;
