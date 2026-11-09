import { BriefcaseBusiness, GraduationCap, Network, Workflow } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export type Service = { title: string; description: string; tags: string[]; icon: LucideIcon; number: string }

export const services: Service[] = [
  {
    number: '01', title: 'Technology consulting', icon: Network,
    description: 'Bring clarity to technology initiatives with practical guidance across systems, platforms, and digital operations.',
    tags: ['Strategy & implementation', 'Cloud and infrastructure', 'Enterprise applications'],
  },
  {
    number: '02', title: 'IT staffing & talent', icon: BriefcaseBusiness,
    description: 'Connect project teams with technology professionals aligned to the work, skills, and outcomes you need.',
    tags: ['Contract staffing', 'Direct placement', 'Flexible workforce support'],
  },
  {
    number: '03', title: 'Digital workforce', icon: Workflow,
    description: 'Support workforce operations with the systems and processes that help people and businesses work better.',
    tags: ['Workforce platforms', 'Systems support', 'Process improvement'],
  },
  {
    number: '04', title: 'Corporate training', icon: GraduationCap,
    description: 'Build practical skills through technology-focused learning shaped around teams and business priorities.',
    tags: ['Platform learning', 'Technical upskilling', 'Team enablement'],
  },
]
