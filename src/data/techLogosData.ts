import type { FC, SVGProps } from 'react'
import {
  WorkdayLogo,
  UkgLogo,
  SapLogo,
  BoomiLogo,
  DevopsLogo,
  OracleLogo,
  SalesforceLogo,
  AwsLogo,
  AzureLogo,
  AdpLogo,
} from '../components/TechLogos'

export interface TechLogoItem {
  id: string
  name: string
  category: string
  Logo: FC<SVGProps<SVGSVGElement>>
}

/**
 * Reusable list of enterprise technology logos for Global Partners.
 * Easily add, remove, or reorder partner logos here.
 */
export const techLogos: TechLogoItem[] = [
  { id: 'workday', name: 'Workday', category: 'Enterprise HCM & Finance', Logo: WorkdayLogo },
  { id: 'ukg', name: 'UKG', category: 'Workforce Management', Logo: UkgLogo },
  { id: 'sap', name: 'SAP', category: 'Enterprise Resource Planning', Logo: SapLogo },
  { id: 'boomi', name: 'Boomi', category: 'Integration & iPaaS', Logo: BoomiLogo },
  { id: 'devops', name: 'DevOps', category: 'CI/CD & Cloud Infrastructure', Logo: DevopsLogo },
  { id: 'oracle', name: 'Oracle', category: 'Database & Cloud Applications', Logo: OracleLogo },
  { id: 'salesforce', name: 'Salesforce', category: 'CRM & Cloud Applications', Logo: SalesforceLogo },
  { id: 'aws', name: 'AWS', category: 'Cloud Infrastructure & Services', Logo: AwsLogo },
  { id: 'azure', name: 'Microsoft Azure', category: 'Cloud Computing & AI', Logo: AzureLogo },
  { id: 'adp', name: 'ADP', category: 'Payroll & Human Capital', Logo: AdpLogo },
]

