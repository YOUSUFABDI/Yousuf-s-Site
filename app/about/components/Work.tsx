import React from "react"
import Title from "@/layouts/Title"
import SubTitle from "@/layouts/SubTitle"
import { motion } from "framer-motion"

const WORK_HISTORY = [
  {
    id: "recapfy",
    role: "Full-Stack Engineer",
    company: "Recapfy",
    logoSrc: "logo-icon.png",
    logoAlt: "recapfyLogo",
    year: "2025",
    description:
      "Recapfy is a professional AI-powered trading journal and SaaS analytics platform. It is designed to help traders improve their performance through automated trade syncing and structured, data-driven insights.",
    logoWidth: 50,
  },
  {
    id: "suuqyo",
    role: "Full-Stack Developer",
    company: "Suuqyo",
    logoSrc: "/suuqyo_logo.svg",
    logoAlt: "suuqyoLogo",
    year: "2024",
    description:
      "Suuqyo is an online marketplace that connects buyers with shop owners. It's designed to make it simple and seamless for you to find quality products or sell your own.",
    logoWidth: 50,
  },
  {
    id: "rasin-tech",
    role: "Full-Stack Developer",
    company: "Rasin Tech",
    logoSrc: "/rasiin_logo.png",
    logoAlt: "rasiinLogo",
    year: "2023",
    description:
      "Started as a junior frontend developer and grew into a full-stack contributor over 3+ years, taking on increasing ownership of enterprise ERPNext systems built on the Frappe Framework. \n Customized and extended core ERPNext modules including Hospital Management System (HIS), HRMS, e-commerce, and Accounting to fit client-specific business workflows.",
  },
]

const Work: React.FC = () => {
  return (
    <div className="flex flex-col gap-5">
      {WORK_HISTORY.map((job, index) => (
        <motion.div
          key={job.id}
          className="flex flex-col gap-5 md:flex-row md:gap-[12.5rem]"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {/* Main "Work" section title wraps only on the first item */}
          <div className="flex flex-[0.20]">
            {index === 0 && <Title>Work</Title>}
          </div>

          <div className="flex flex-col flex-1 gap-4 text-sm text-lightPrimary dark:text-darkPrimary leading-relaxed">
            <div className="flex items-start justify-between mt-4">
              <div className="flex items-center gap-9">
                <img
                  src={job.logoSrc}
                  alt={job.logoAlt}
                  width={job.logoWidth}
                />
                <div className="flex flex-col gap-1">
                  <Title>{job.role}</Title>
                  <SubTitle>{job.company}</SubTitle>
                </div>
              </div>
              <span className="whitespace-nowrap font-medium">{job.year}</span>
            </div>
            <p className="whitespace-pre-line">{job.description}</p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default Work
