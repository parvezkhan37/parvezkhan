// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: ['Parvez', 'Musharraf', 'Khan'],
  role: 'Java full stack developer',
  intro:
    'I build banking and payments software at TBX (formerly Transbnk): Spring Boot services, high-volume data pipelines, and the Angular and React screens on top of them.',
  location: 'Thane, Maharashtra',
  email: 'musharrafkhankpm@gmail.com',
  phone: '+91 96571 31928',
  phoneHref: 'tel:+919657131928',
  github: 'https://github.com/parvezkhan37',
  linkedin: 'https://linkedin.com/in/pmusharrafkhan',
  resume: '/Parvez_Khan_Resume.pdf',
}

export const nav = [
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
]

export const stats = [
  { value: 2, suffix: '+', label: 'years building enterprise banking and payments modules' },
  { value: 40, suffix: '%', prefix: 'up to ', label: 'throughput gain on high-volume bulk processing' },
  { value: 2, suffix: '', label: 'awards at TBX, for customer delight and team delivery' },
]

export const projects = [
  {
    visual: 'gift',
    title: 'GIFT City for IndusInd Bank',
    text: 'A new banking product for IndusInd Bank. I built modules of the client portal and features of the admin portal, and implemented the bank’s compliance requirements across both.',
    tags: ['Client portal', 'Admin portal', 'Bank compliance'],
  },
  {
    visual: 'delivery',
    title: 'Suryoday Small Finance Bank portals',
    text: 'I worked on the initial delivery of two portals for the bank: the Ops user portal for administrators and the CIB user portal for its clients. The work was planned around a fixed timeline.',
    tags: ['Ops portal (admin)', 'CIB client portal'],
  },
  {
    visual: 'banks',
    title: 'Bank account validation',
    text: 'A Trusthub module that validates corporate and retail bank accounts in real time. I integrated the APIs of different banks and built it to keep working under heavy load.',
    tags: ['Multiple bank APIs', 'Real time', 'High volume'],
  },
  {
    visual: 'batch',
    title: 'Bulk payment and validation processing',
    text: 'Asynchronous bulk processing for payout and account validation calls. Batch inserts and optimized MySQL queries raised throughput by up to 40%.',
    tags: ['Spring Boot', 'MySQL', 'Async', 'Batch inserts'],
  },
  {
    visual: 'portal',
    title: 'Admin and user portals',
    text: 'Responsive Angular portals on Spring Boot REST APIs, with role-based dashboards, user management, reports and logs, secured with JWT.',
    tags: ['Angular', 'REST APIs', 'JWT', 'RBAC'],
  },
  {
    visual: 'download',
    title: 'Download Center',
    text: 'Bulk exports to CSV, Excel and PDF with dynamic filters, pagination and background processing.',
    tags: ['Background jobs', 'Exports'],
  },
  {
    visual: 'helpdesk',
    title: 'Internal helpdesk',
    text: 'A ticket-based helpdesk with SLA timers and escalation logic, so an ageing ticket moves up before it is missed.',
    tags: ['SLA timers', 'Escalation'],
  },
]

export const job = {
  title: 'Software Developer (Java Full Stack)',
  company: 'TBX (formerly Transbnk Solutions Pvt. Ltd.)',
  place: 'Mumbai, India',
  period: 'Sept 2024 to present',
  points: [
    ['Trusthub platform', 'Built and optimized core backend modules for an enterprise transactional banking SaaS platform with Spring Boot, JPA and MySQL.'],
    ['GIFT City for IndusInd Bank', 'Built client portal modules and admin portal features for a new banking product, along with the bank’s compliance requirements.'],
    ['Suryoday Small Finance Bank', 'Worked on the initial delivery of the Ops user portal (admin) and the CIB user portal (client) to the given timeline.'],
    ['Risk Radar, a Trusthub module', 'Engineered automated end-of-day and beginning-of-day statement fetching with Java virtual threads.'],
    ['Bank account validation', 'Integrated different bank APIs to validate corporate and retail accounts in real time, built for heavy load.'],
    ['Payouts', 'Built payout and payment gateway services with audit logs, validations and error handling.'],
    ['NACH mandates', 'Implemented mandate registration and automated payments through the Xtend NACH integration.'],
    ['Security', 'Secured services with JWT and role-based access control, tested APIs in Postman and Swagger, and remediated VAPT findings.'],
  ],
}

export const education = [
  { title: 'B.Tech, Computer Science', place: "St. Mary's Group of Institutions, Hyderabad", note: '2019 to 2023, CGPA 7.26' },
  { title: 'Full Stack Java Developer', place: 'JSpiders, Thane', note: 'Certification' },
  { title: 'HSC (10+2)', place: 'S.H.A. Rais Jr. College, Bhiwandi' },
  { title: 'SSC (10th)', place: 'S.A.M. High School, Bhiwandi' },
]

export const skills = [
  ['Languages', ['Java 8 / 17 / 21', 'SQL', 'JavaScript', 'HTML5', 'CSS3']],
  ['Backend', ['Spring Boot', 'Spring MVC', 'Spring Security', 'JPA', 'Hibernate', 'REST APIs', 'Microservices']],
  ['Concurrency', ['Virtual threads (Project Loom)', 'Multithreading', 'Async processing', 'Batch processing']],
  ['Frontend', ['Angular', 'ReactJS', 'SCSS']],
  ['Databases', ['MySQL', 'Oracle', 'Bulk inserts', 'Query optimization']],
  ['Security', ['JWT', 'RBAC', 'VAPT remediation']],
  ['Tools', ['Git', 'GitHub', 'Maven', 'Postman', 'Swagger', 'IntelliJ IDEA', 'VS Code', 'SQLyog', 'DBeaver']],
  ['Monitoring and OS', ['Grafana', 'Metabase', 'Ubuntu', 'Linux CLI']],
  ['Concepts', ['OOP', 'MVC', 'Design patterns', 'Exception handling', 'API testing', 'System design']],
]

export const awards = [
  { title: 'Spot Award, Customer Delight', date: 'May 2025', text: 'For outstanding contribution and client impact.' },
  { title: 'GIFT City Quarterly Team Performance Award', date: 'June 2026', text: 'For exceptional team delivery on the IndusInd Bank GIFT City product.' },
]
