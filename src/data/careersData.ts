export interface JobOpportunity {
  id: string
  refCode: string
  title: string
  department: string
  location: string
  workplaceType: 'Remote' | 'Hybrid' | 'On-site'
  employmentType: 'Full-time' | 'Contract' | 'Contract-to-Hire'
  experienceLevel: string
  postedDate: string
  summary: string
  tags: string[]
  responsibilities: string[]
  qualifications: string[]
  niceToHave?: string[]
}

export const jobOpportunities: JobOpportunity[] = [
  {
    id: 'cloud-devops-architect',
    refCode: 'GP-ENG-101',
    title: 'Senior Cloud & DevOps Architect',
    department: 'Cloud & Infrastructure',
    location: 'Remote (US) / Dover, DE',
    workplaceType: 'Remote',
    employmentType: 'Full-time',
    experienceLevel: '6+ years',
    postedDate: 'Recently Added',
    summary:
      'Lead architecture, automation, and CI/CD operations for enterprise client cloud environments across AWS and hybrid infrastructure. You will design resilient multi-account architectures, automate infrastructure deployment with Terraform, and guide container orchestration.',
    tags: ['AWS', 'DevOps', 'Terraform', 'Kubernetes (EKS)', 'Docker', 'CI/CD'],
    responsibilities: [
      'Design, architect, and deploy highly scalable, secure AWS multi-region infrastructure.',
      'Construct robust CI/CD deployment pipelines using GitHub Actions, GitLab CI, and ArgoCD.',
      'Standardize Infrastructure-as-Code (IaC) modular frameworks using Terraform and Ansible.',
      'Implement enterprise cloud governance, automated observability (Datadog/CloudWatch), and zero-trust security postures.',
      'Partner directly with enterprise engineering leaders to accelerate deployment frequency and cut cycle times.',
    ],
    qualifications: [
      '6+ years of hands-on experience in Cloud Architecture, DevOps, or Site Reliability Engineering (SRE).',
      'Demonstrated expertise across core AWS services (EKS, VPC, RDS, IAM, Lambda, CloudFront).',
      'Strong proficiency with Terraform and automated configuration management tools.',
      'Deep practical experience with Docker containerization and Kubernetes cluster administration.',
      'Bachelor’s degree in Computer Science, Engineering, or equivalent professional experience.',
    ],
    niceToHave: [
      'AWS Solutions Architect Professional or DevOps Engineer Professional certification.',
      'Experience with FinOps cloud cost optimization and SOC2 compliance automation.',
    ],
  },
  {
    id: 'sap-boomi-specialist',
    refCode: 'GP-INT-102',
    title: 'SAP & Dell Boomi Integration Specialist',
    department: 'Enterprise Platforms',
    location: 'Hybrid / Dover, DE or Remote (US)',
    workplaceType: 'Hybrid',
    employmentType: 'Full-time',
    experienceLevel: '5+ years',
    postedDate: 'Featured Role',
    summary:
      'Architect and build mission-critical enterprise integration pipelines connecting SAP S/4HANA with third-party SaaS platforms and legacy systems using Dell Boomi AtomSphere.',
    tags: ['SAP S/4HANA', 'Dell Boomi', 'REST/SOAP APIs', 'EDI', 'XML/JSON', 'BAPIs'],
    responsibilities: [
      'Architect, develop, and test robust integration processes within the Dell Boomi AtomSphere platform.',
      'Configure SAP connectors, IDocs, RFCs, and BAPIs for real-time and scheduled batch synchronization.',
      'Design RESTful web services, API gateways, and asynchronous event-driven integrations.',
      'Troubleshoot and optimize production integration flows, error handlers, and message transformation queues.',
      'Collaborate with functional SAP consultants to align data dictionaries and transformation mappings.',
    ],
    qualifications: [
      '5+ years of enterprise middleware development experience with a primary focus on Dell Boomi.',
      'Solid working knowledge of SAP ERP / S/4HANA data structures, IDocs, and standard integration patterns.',
      'Strong expertise in XML, JSON, XSLT, Groovy or JavaScript for complex data transformations.',
      'Proven track record delivering reliable B2B and application-to-application (A2A) workflows.',
    ],
    niceToHave: [
      'Dell Boomi Certified Professional Developer or Architect certification.',
      'Experience with Salesforce or Workday Boomi connectors.',
    ],
  },
  {
    id: 'ukg-kronos-consultant',
    refCode: 'GP-WFM-103',
    title: 'UKG / Kronos Workforce Management Consultant',
    department: 'Workforce Platforms',
    location: 'Remote (US)',
    workplaceType: 'Remote',
    employmentType: 'Full-time',
    experienceLevel: '4+ years',
    postedDate: 'High Priority',
    summary:
      'Deliver strategic functional advisory, configuration, and optimization services for enterprise clients deploying UKG Pro, UKG Dimensions, and Kronos Workforce Central systems.',
    tags: ['UKG Pro', 'UKG Dimensions', 'Kronos WFC', 'Timekeeping', 'Scheduling', 'Accruals'],
    responsibilities: [
      'Translate complex client union rules, labor agreements, and wage-and-hour policies into UKG/Kronos pay rules and work policies.',
      'Configure and maintain Timekeeping, Accruals, Attendance, Advanced Scheduling, and Leave modules.',
      'Support system integrations with enterprise payroll platforms including ADP, Workday, and SAP.',
      'Facilitate user acceptance testing (UAT), author procedural guides, and lead train-the-trainer workshops.',
      'Provide post-go-live hypercare and ongoing operational platform enhancements.',
    ],
    qualifications: [
      '4+ years of hands-on functional configuration experience with UKG Dimensions, UKG Pro, or Kronos Workforce Central.',
      'In-depth knowledge of workforce management best practices, labor compliance, and complex shift schedules.',
      'Strong problem-solving capability with pay code rules, holiday profiles, and interface troubleshooting.',
      'Exceptional verbal and written communication skills for engaging senior HR and payroll stakeholders.',
    ],
    niceToHave: [
      'UKG Certified Implementation Consultant credentials.',
      'Experience with Dell Boomi or UKG Integration Hub (WIM/Dell Boomi).',
    ],
  },
  {
    id: 'workday-hcm-analyst',
    refCode: 'GP-ERP-104',
    title: 'Workday HCM & Financials Solutions Analyst',
    department: 'Enterprise Cloud Applications',
    location: 'Remote (US) / Hybrid',
    workplaceType: 'Remote',
    employmentType: 'Contract-to-Hire',
    experienceLevel: '4+ years',
    postedDate: 'Recently Added',
    summary:
      'Drive business process optimization, security design, and reporting across Workday Core HCM, Compensation, and Financial Management for growing enterprise clients.',
    tags: ['Workday HCM', 'Workday Financials', 'Report Writer', 'Calculated Fields', 'EIB'],
    responsibilities: [
      'Review, streamline, and configure Workday business processes (BPs) across Core HCM, Benefits, and Absence.',
      'Build custom Advanced, Matrix, and Composite reports utilizing complex Calculated Fields.',
      'Execute mass data updates and imports using Workday Enterprise Interface Builder (EIB).',
      'Manage domain and business process security policy configurations following segregation-of-duties principles.',
      'Conduct regression testing for biannual Workday major feature updates.',
    ],
    qualifications: [
      '4+ years of direct functional administration and configuration experience in Workday.',
      'Demonstrated expertise in Workday Report Writer and EIB inbound/outbound templates.',
      'Deep understanding of HR operational lifecycles and business process condition rules.',
      'Analytical mindset with meticulous attention to data integrity and confidential employee records.',
    ],
    niceToHave: [
      'Workday Pro Certification in HCM or Reporting.',
      'Experience configuring Workday Financials or Prism Analytics.',
    ],
  },
  {
    id: 'fullstack-engineer',
    refCode: 'GP-SWE-105',
    title: 'Senior Full-Stack React & Node.js Engineer',
    department: 'Software Engineering',
    location: 'Remote (US)',
    workplaceType: 'Remote',
    employmentType: 'Full-time',
    experienceLevel: '5+ years',
    postedDate: 'Active Opening',
    summary:
      'Architect and build modern client-facing applications and microservices. You will work on cutting-edge web platforms delivering seamless performance, accessibility, and robust API integrations.',
    tags: ['React', 'TypeScript', 'Node.js', 'Next.js / Vite', 'Tailwind CSS', 'PostgreSQL'],
    responsibilities: [
      'Develop modular, accessible, and high-performance user interfaces using React, TypeScript, and modern CSS.',
      'Design and deploy scalable RESTful and GraphQL backend microservices using Node.js and Express/NestJS.',
      'Implement robust test suites with Vitest, Jest, and Playwright for continuous integration.',
      'Collaborate with UX/UI designers, product leaders, and platform engineers to deliver end-to-end features.',
      'Conduct code reviews, mentor junior engineers, and promote engineering best practices.',
    ],
    qualifications: [
      '5+ years of software development experience building enterprise web applications.',
      'Deep proficiency in modern TypeScript, React 18+, state management, and modern component architectures.',
      'Solid backend fundamentals with Node.js, asynchronous event loops, and database design (PostgreSQL/MongoDB).',
      'Strong grasp of web security (OAuth2, JWT, CORS, CSP) and web performance optimization.',
    ],
    niceToHave: [
      'Experience with AWS serverless (Lambda, DynamoDB, API Gateway).',
      'Familiarity with enterprise design systems and accessibility (WCAG 2.1 AA) standards.',
    ],
  },
]
