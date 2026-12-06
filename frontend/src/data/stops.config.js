import AboutSection from '../ui/sections/AboutSection'
import EducationSection from '../ui/sections/EducationSection'
import ExperienceSection from '../ui/sections/ExperienceSection'
import ProjectsSection from '../ui/sections/ProjectsSection'
import HobbiesSection from '../ui/sections/HobbiesSection'
import ContactSection from '../ui/sections/ContactSection'

const STOPS = [
  {
    id: 'cpu',
    label: 'About',
    dataKey: 'About_Me',
    SectionComponent: AboutSection,
    accentColor: '#00ff88',
    cameraPosition: [3, 3, 12],
    lookAt: [0, 1, 5],
  },
  {
    id: 'motherboard',
    label: 'Education',
    dataKey: 'Education',
    SectionComponent: EducationSection,
    accentColor: '#4fc3f7',
    cameraPosition: [-5, 1, 4],
    lookAt: [-10, -1, 0],
  },
  {
    id: 'gpu',
    label: 'Experience',
    dataKey: 'Professional_Experience',
    SectionComponent: ExperienceSection,
    accentColor: '#aa00ff',
    cameraPosition: [3, -2, -2],
    lookAt: [-2, -5, -6],
  },
  {
    id: 'ram',
    label: 'Projects',
    dataKey: 'Personal_Projects',
    SectionComponent: ProjectsSection,
    accentColor: '#ff6d00',
    cameraPosition: [-2, 8, -5],
    lookAt: [-5, 5, -9],
  },
  {
    id: 'storage',
    label: 'Hobbies',
    dataKey: 'Hobbies',
    SectionComponent: HobbiesSection,
    accentColor: '#ff1744',
    cameraPosition: [6, -6, -11],
    lookAt: [4, -8, -14],
  },
  {
    id: 'iopanel',
    label: 'Contact',
    dataKey: 'contact',
    SectionComponent: ContactSection,
    accentColor: '#00e5ff',
    cameraPosition: [0, 1, -15],
    lookAt: [0, 0, -21],
  },
]

export default STOPS
