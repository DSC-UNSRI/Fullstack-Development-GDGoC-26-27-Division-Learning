export type BrandColor = 'blue' | 'red' | 'yellow' | 'green'

export type SectionId = 'home' | 'about' | 'team' | 'roadmap' | 'learning'

export interface SiteInfo {
  organization: string
  division: string
  university: string
  heroDescription: string
  aboutTitle: string
  aboutDescription: string
  technologiesTitle: string
  coreTeamTitle: string
  membersTitle: string
  roadmapTitle: string
  roadmapIntro: string
  learningTitle: string
  learningIntro: string
}

export interface NavItem {
  id: SectionId
  label: string
  href: `#${SectionId}`
}

export interface TechnologyItem {
  id: string
  name: string
  logoSrc?: string
}

export interface SocialLinks {
  instagram?: string
  linkedin?: string
  github?: string
}

export interface TeamMember {
  id: string
  name: string
  major: string
  batch: string
  quote: string
  photoSrc?: string
  socials: SocialLinks
}

export interface RoadmapStep {
  id: string
  order: number
  title: string
  description: string
  dateLabel?: string
  isMainEvent?: boolean
}

export interface LearningFile {
  id: string
  title: string
  description: string
  driveUrl: string
  githubUrl?: string
  imageSrc?: string
  iconName?: string
  accentColor: BrandColor
}
