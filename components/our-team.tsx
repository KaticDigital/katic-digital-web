import { Linkedin } from "lucide-react";
import Image from "next/image";

const teamMembers = [
  {
    name: "Milanko Katić",
    role: "Founder & CEO",
    description:
      "Leads innovation and strategy with a passion for AI and digital transformation.",
    image: "/images/katic-CEO.jpg",
    linkedin: "https://www.linkedin.com/in/katic", 
  },
  {
    name: "Emma Novak",
    role: "Head of AI Integration",
    description:
      "Specializes in automation workflows and business intelligence systems.",
    image: "/images/katic-digital-logo.png",
    linkedin: "",
  },
  {
    name: "David Chen",
    role: "Data Science Lead",
    description:
      "Transforms raw data into actionable insights for smarter business decisions.",
    image: "/images/katic-digital-logo.png",
    linkedin: "",
  },
];

export default function OurTeam() {
  return (
    <section className="relative py-20 bg-[#030712] overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(79,70,229,0.15)_0%,rgba(3,7,18,1)_60%)]"></div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <p className="text-indigo-400 uppercase tracking-wide mb-2">Meet the Team</p>
        <h2 className="text-4xl font-semibold text-white mb-4">
          The People Behind the Vision
        </h2>
        <p className="text-indigo-200/70 mb-12 max-w-2xl mx-auto">
          A diverse group of innovators, strategists, and technologists dedicated to
          transforming how businesses grow. Together, we build solutions that
          empower the next generation of digital leaders.
        </p>

        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className="group transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative mx-auto w-40 h-40 mb-4 rounded-full overflow-hidden border-2 border-indigo-500/20 group-hover:border-indigo-400 transition-all duration-300 shadow-lg shadow-indigo-500/10">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <h3 className="text-xl font-medium text-white">{member.name}</h3>
              <p className="text-indigo-400 text-sm flex items-center justify-center gap-1">
                  {member.role}
                  {member.linkedin && (
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-400 hover:text-indigo-300 transition-colors duration-200"
                    >
                      <Linkedin size={16} strokeWidth={1.3} className="opacity-80" />
                    </a>
                  )}
                </p>
              <p className="mt-2 text-indigo-200/70 text-sm max-w-xs mx-auto">
                {member.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
