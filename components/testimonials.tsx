"use client";

import { useState } from "react";
import useMasonry from "@/utils/useMasonry";
import Image, { StaticImageData } from "next/image";
import CaseImg01 from "@/public/images/testimonial-01.jpg";
import CaseImg02 from "@/public/images/testimonial-02.jpg";
import CaseImg03 from "@/public/images/testimonial-03.jpg";
import CaseImg04 from "@/public/images/testimonial-04.jpg";
import CaseImg05 from "@/public/images/testimonial-05.jpg";
import CaseImg06 from "@/public/images/testimonial-06.jpg";
import CaseImg07 from "@/public/images/testimonial-07.jpg";
import CaseImg08 from "@/public/images/testimonial-08.jpg";
import CaseImg09 from "@/public/images/testimonial-09.jpg";
import Logo from "@/public/images/logo.svg"; // your agency logo

const caseStudies = [
  {
    img: CaseImg01,
    clientImg: Logo,
    name: "Retail Chain Automation",
    company: "SmartMart",
    content:
      "Katic Digital implemented an AI-powered inventory management system that reduced stockouts by 42% and optimized reordering using predictive analytics, saving the client over $38,000 annually.",
    categories: [1, 3, 4],
  },
  {
    img: CaseImg02,
    clientImg: Logo,
    name: "Lead Scoring with AI",
    company: "CloudWorks CRM",
    content:
      "We built a machine learning model that analyzed over 10,000 customer data points, increasing qualified lead conversion by 28% while cutting manual lead vetting time in half.",
    categories: [1, 2, 4],
  },
  {
    img: CaseImg03,
    clientImg: Logo,
    name: "Social Intelligence Dashboard",
    company: "UrbanStyle Fashion",
    content:
      "Using our in-house BI dashboard, we tracked sentiment and campaign performance in real time, helping UrbanStyle boost engagement by 56% and identify 3 new profitable demographics.",
    categories: [1, 2, 3],
  },
  {
    img: CaseImg04,
    clientImg: Logo,
    name: "Process Automation Suite",
    company: "BlueLine Logistics",
    content:
      "Through robotic process automation (RPA), Katic Digital helped BlueLine cut administrative workload by 62%, freeing up 380 staff hours per month and reducing error rates dramatically.",
    categories: [1, 4],
  },
  {
    img: CaseImg05,
    clientImg: Logo,
    name: "Customer Experience Chatbot",
    company: "NovaBank",
    content:
      "Our team developed an intelligent chatbot that handled 80% of daily inquiries, reducing response times from 12 minutes to under 1 minute, and increasing satisfaction ratings by 33%.",
    categories: [1, 4, 5],
  },
  {
    img: CaseImg06,
    clientImg: Logo,
    name: "Predictive Analytics for Sales",
    company: "EcoHome Supplies",
    content:
      "Using AI-driven forecasting models, EcoHome’s sales team identified seasonal trends and increased quarterly revenue by 19% without additional ad spend.",
    categories: [1, 2, 5],
  },
  {
    img: CaseImg07,
    clientImg: Logo,
    name: "Digital Transformation Strategy",
    company: "Stellar Manufacturing",
    content:
      "We created a complete digital transformation roadmap, migrating legacy systems to the cloud and integrating AI-based quality control. Operational efficiency rose by 31%.",
    categories: [1, 4],
  },
  {
    img: CaseImg08,
    clientImg: Logo,
    name: "Marketing Automation Workflow",
    company: "GlowHealth Clinic",
    content:
      "Our automation strategy synced patient CRM data with email workflows and social ads, reducing missed appointments by 46% and doubling campaign ROI in 3 months.",
    categories: [1, 3, 5],
  },
  {
    img: CaseImg09,
    clientImg: Logo,
    name: "AI Sentiment Analysis",
    company: "BrightFoods",
    content:
      "We integrated an AI model that monitored brand mentions and emotions in real time, allowing BrightFoods to respond 6× faster to public feedback and improve brand trust metrics.",
    categories: [1, 3, 5],
  },
];

export default function Testimonials() {
  const masonryContainer = useMasonry();
  const [category, setCategory] = useState<number>(1);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="border-t py-12 md:py-20 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1]">
        {/* Section header */}
        <div className="mx-auto max-w-3xl pb-12 text-center">
          <h2 className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
            Real-World Impact Stories
          </h2>
          <p className="text-lg text-indigo-200/65">
            A look at how Katic Digital transforms small and mid-sized businesses
            through AI integration, automation, and data intelligence.
          </p>
        </div>

        <div>
          {/* Buttons */}
          <div className="flex justify-center pb-12 max-md:hidden md:pb-16">
            <div className="relative inline-flex flex-wrap justify-center rounded-[1.25rem] bg-gray-800/40 p-1">
              {[
                { id: 1, label: "View All", icon: "grid" },
                { id: 2, label: "AI & Analytics", icon: "ai" },
                { id: 3, label: "Marketing Automation", icon: "marketing" },
                { id: 4, label: "Digital Transformation", icon: "transform" },
                { id: 5, label: "Customer Experience", icon: "chat" },
              ].map((btn) => (
                <button
                  key={btn.id}
                  className={`flex h-8 items-center gap-2.5 whitespace-nowrap rounded-full px-3 text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-indigo-200 ${
                    category === btn.id
                      ? "relative bg-linear-to-b from-gray-900 via-gray-800/60 to-gray-900 before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_bottom,--theme(--color-indigo-500/0),--theme(--color-indigo-500/.5))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)]"
                      : "opacity-65 transition-opacity hover:opacity-90"
                  }`}
                  aria-pressed={category === btn.id}
                  onClick={() => setCategory(btn.id)}
                >
                  <span
                    className={`${
                      category === btn.id
                        ? "text-indigo-500"
                        : "text-gray-600"
                    }`}
                  >
                    ●
                  </span>
                  <span>{btn.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Cards */}
          <div
            className="mx-auto grid max-w-sm items-start gap-6 sm:max-w-none sm:grid-cols-2 lg:grid-cols-3"
            ref={masonryContainer}
          >
            {caseStudies.map((study, index) => (
              <div key={index} className="group">
                <CaseStudy study={study} category={category}>
                  {study.content}
                </CaseStudy>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CaseStudy({
  study,
  category,
  children,
}: {
  study: {
    img: StaticImageData;
    clientImg: StaticImageData;
    name: string;
    company: string;
    content: string;
    categories: number[];
  };
  category: number;
  children: React.ReactNode;
}) {
  return (
    <article
      className={`relative rounded-2xl bg-linear-to-br from-gray-900/50 via-gray-800/25 to-gray-900/50 p-5 backdrop-blur-xs transition-opacity before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:border before:border-transparent before:[background:linear-gradient(to_right,var(--color-gray-800),var(--color-gray-700),var(--color-gray-800))_border-box] before:[mask-composite:exclude_!important] before:[mask:linear-gradient(white_0_0)_padding-box,_linear-gradient(white_0_0)] ${
        !study.categories.includes(category) ? "opacity-30" : ""
      }`}
    >
      <div className="flex flex-col gap-4">
        <div>
          <Image src={study.clientImg} height={36} alt="Client logo" />
        </div>
        <p className="text-indigo-200/65">{children}</p>
        <div className="flex items-center gap-3">
          <Image
            className="inline-flex shrink-0 rounded-full"
            src={study.img}
            width={36}
            height={36}
            alt={study.name}
          />
          <div className="text-sm font-medium text-gray-200">
            <span>{study.name}</span>
            <span className="text-gray-700"> — </span>
            <span className="text-indigo-200/65">{study.company}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
