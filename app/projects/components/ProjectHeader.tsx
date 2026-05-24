"use client"

import React from "react"
import SubTitle from "@/layouts/SubTitle"
import Title from "@/layouts/Title"
import { motion } from "framer-motion"
import Link from "next/link"

interface ProjectHeaderPropsDT {
  createdDT: string
  projectName: string
  description: string
  detailedDescription?: string
  infrastructure?: string[] // Changed from string to string array
  githubLink: string
  liveDemo: string
}

const ProjectHeader: React.FC<ProjectHeaderPropsDT> = ({
  createdDT,
  projectName,
  description,
  detailedDescription,
  infrastructure,
  githubLink,
  liveDemo,
}) => {
  return (
    <div className="flex flex-col gap-6">
      {/* Top Meta Links and Dates */}
      <div className="flex flex-wrap items-center gap-3 relative w-fit">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <SubTitle>{createdDT}</SubTitle>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <SubTitle>&#x2022;</SubTitle>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Link
            href={liveDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="group text-sm transition-colors duration-150 ease-in-out"
          >
            <span className="group-hover:text-lightPrimary dark:group-hover:text-darkPrimary underline text-lightSecondary dark:text-darkSecondary">
              Visit Live project
            </span>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Link
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group text-sm transition-colors duration-150 ease-in-out"
          >
            <span className="group-hover:text-lightPrimary dark:group-hover:text-darkPrimary underline text-lightSecondary dark:text-darkSecondary">
              Visit Github
            </span>
          </Link>
        </motion.div>
      </div>

      {/* Main Headers & Content Layouts */}
      <motion.div
        className="flex flex-col gap-4 text-sm text-lightPrimary dark:text-darkPrimary leading-relaxed"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <Title>{projectName}</Title>

        {/* Paragraph 1: Project Details */}
        <p className="text-base font-normal">
          {detailedDescription || description}
        </p>

        {/* Dynamic Infrastructure Bullet Points */}
        {infrastructure && infrastructure.length > 0 && (
          <div className="flex flex-col gap-2 mt-2">
            <strong className="text-lightPrimary dark:text-darkPrimary font-medium block">
              Infrastructure & Deployment:
            </strong>
            <ul className="list-disc pl-5 space-y-1.5 opacity-85 text-lightSecondary dark:text-darkSecondary">
              {infrastructure.map((bullet, index) => (
                <li key={index}>{bullet}</li>
              ))}
            </ul>
          </div>
        )}
      </motion.div>
    </div>
  )
}

export default ProjectHeader
