import { SkillCategory, Certification, Project } from "@/types"

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React", level: "Advanced" },
      { name: "Next.js", level: "Advanced" },
      { name: "TypeScript", level: "Advanced" },
      { name: "Tailwind CSS", level: "Advanced" },
      { name: "Framer Motion", level: "Intermediate" },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Java/Spring", level: "Advanced" },
      { name: "Node.js", level: "Advanced" },
      { name: "Express", level: "Advanced" },
      { name: "Python", level: "Intermediate" },
      { name: "Spark", level: "Intermediate" },
      { name: "Scala", level: "Intermediate" },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "Oracle", level: "Advanced" },
      { name: "DynamoDB", level: "Advanced" },
      { name: "PostgreSQL", level: "Advanced" },
      { name: "MongoDB", level: "Intermediate" },
      { name: "Redis", level: "Intermediate" },
      { name: "Snowflake", level: "Advanced" },
    ],
  },
  {
    category: "Tools & Infrastructure",
    skills: [
      { name: "Git", level: "Advanced" },
      { name: "Docker", level: "Advanced" },
      { name: "AWS", level: "Advanced" },
      { name: "Kubernetes", level: "Intermediate" },
      { name: "Apache Airflow", level: "Intermediate" },
      { name: "MuleSoft", level: "Intermediate" },
    ],
  },
  {
    category: "AI Tools",
    skills: [
      { name: "Copilot", level: "Advanced" },
      { name: "Gemini", level: "Intermediate" },
      { name: "Codex", level: "Intermediate" },
      { name: "Claude Code", level: "Advanced" },
      { name: "Cursor", level: "Advanced" },
      { name: "Windsurf", level: "Intermediate" },
      { name: "Bolt", level: "Intermediate" },
      { name: "V0", level: "Advanced" },
    ],
  },
]

export const certifications: Certification[] = [
  {
    title: "Microsoft Certified: Azure Developer Associate",
    issuer: "Microsoft",
    date: "May 2024",
    link: "#",
  },
  {
    title: "AWS Certified SysOps Administrator – Associate",
    issuer: "Amazon Web Services",
    date: "Mar 2024",
    link: "#",
  },
  {
    title: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services",
    date: "Feb 2024",
    link: "#",
  },
  {
    title: "AWS Certified Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "Jun 2021",
    link: "#",
  },
  {
    title: "ORACLE Database SQL Certified Expert",
    issuer: "Oracle",
    date: "Jun 2014",
    link: "#",
  },
  {
    title: "ORACLE Certified Professional JAVA SE 6 Programmer",
    issuer: "Oracle",
    date: "Jun 2013",
    link: "#",
  },
]

export const projects: Project[] = [
  {
    title: "Small Account Migration & Serverless Initiative",
    year: "2023 - Present",
    company: "CapitalOne",
    description: "Migrated existing MFA APIs to a new AWS account specific to the team to reduce security risks. Led the migration of existing MFA APIs to serverless infrastructure, including Fargate and Lambda functions.",
    techStack: ["AWS", "Lambda", "Fargate", "Security", "Serverless"],
  },
  {
    title: "Cloud Migration & Snowflake Integration",
    year: "2022 - 2023",
    company: "E*TRADE Financial Corporation",
    description: "Developed an application to migrate data from on-prem databases (Db2, Sybase, Hive, Teradata) to Snowflake. Orchestrated migration jobs using Apache Airflow and Azure Databricks.",
    techStack: ["Snowflake", "Azure Databricks", "Apache Airflow", "Java", "Spark"],
  },
  {
    title: "DynamoDB Migration & CuRE SDPv4",
    year: "2020 - 2022",
    company: "CapitalOne",
    description: "Migrated backend data store from LDAP to DynamoDB. Developed CuRE SDPv4 to log customer-related audit logs into data warehouses like Snowflake, DataBricks, and One Lake.",
    techStack: ["DynamoDB", "Snowflake", "DataBricks", "LDAP", "One Lake"],
  },
  {
    title: "Workday & Ariba Integration",
    year: "2019 - 2020",
    company: "E*TRADE Financial Corporation",
    description: "Integrated Workday HCM with on-prem applications using MuleSoft System APIs. Developed SOAP web services for Ariba SAP integration to validate supplier and invoice data.",
    techStack: ["MuleSoft", "Workday", "SAP Ariba", "SOAP", "System APIs"],
  },
  {
    title: "Scale Launch & Field First Initiative",
    year: "2017 - 2019",
    company: "TCC",
    description: "Deployed POS application across 575+ stores. Improved POS system for agents and migrated agent clocking management from Oracle Cloud HCM to FILIS.",
    techStack: ["POS", "Oracle Cloud", "Data Migration", "Production Support"],
  },
  {
    title: "Multifactor Authentication & Call Center Plus",
    year: "2015 - 2017",
    company: "ConnectYourCare",
    description: "Implemented MFA (email/text) for the login module. Enhanced call center application with workflows for editing user information and call history tracking.",
    techStack: ["MFA", "Security", "Web Development", "Workflow Automation"],
  },
]
