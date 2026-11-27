/**
 * Public portfolio settings. Never put passwords, API keys or secrets here.
 * These details are shown on your publicly accessible website.
 */
export const portfolioConfig = {
  fullName: 'DANIEL VIJAY GORREMACHU',
  shortName: 'DANIEL GORREMACHU',
  role: 'Cybersecurity & VAPT Practitioner',
  subtitle: 'Cybersecurity Enthusiast  /  VAPT  /  Security Operations',
  email: 'danielvijayg.off@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/danielvijayg007/',
  github: 'https://github.com/danielvijayg007',
  location: 'BALLARI, KARNATAKA, INDIA',
  education: {
    qualification: 'MCA (Master of Computer Applications)',
    institution: 'KARNATAK UNIVERSITY, DHARWAD',
    graduationYear: '2024',
    training: 'Cybersecurity With GenAI, NIIT'
  },
  degreeCredential: {
    title: 'Master of Computer Applications',
    university: 'Karnatak University, Dharwad',
    examination: 'October 2024',
    classification: 'First Class',
    conferralDate: '23 April 2026',
    image: '/credentials/mca-degree-public.webp',
    pdf: '/credentials/mca-degree-public.pdf'
  },
  /** Paths below match the files in public/credentials/. */
  certifications: [
    {
      title: 'Cybersecurity With GenAI — Advanced Program',
      issuer: 'NIIT',
      year: '2026',
      issued: '16 November 2026',
      kind: 'Advanced program completion · 368 hours',
      image: '/credentials/niit-cybersecurity-with-genai-preview.png',
      file: '/credentials/niit-cybersecurity-with-genai-certificate.pdf'
    },
    {
      title: 'Introduction to Cybersecurity',
      issuer: 'Cisco Networking Academy',
      year: '2026',
      issued: '24 November 2026',
      kind: 'Course certificate + verified digital badge',
      image: '/credentials/introduction-to-cybersecurity-badge.png',
      file: '/credentials/introduction-to-cybersecurity-certificate.pdf'
    },
    {
      title: 'Networking Basics',
      issuer: 'Cisco Networking Academy',
      year: '2026',
      issued: '27 November 2026',
      kind: 'Course certificate + verified digital badge',
      image: '/credentials/networking-basics-badge.png',
      file: '/credentials/networking-basics-certificate.pdf'
    },
    {
      title: 'Introduction to Critical Infrastructure Protection (ICIP)',
      issuer: 'OPSWAT',
      year: '2026',
      kind: 'Digital badge',
      image: '/credentials/opswat-icip-badge.png'
    },
    {
      title: 'Python Using AI Workshop',
      issuer: 'AI FOR TECHIES',
      year: '2025',
      issued: '21 December 2025',
      kind: 'Workshop completion',
      image: '/credentials/python-using-ai-workshop.png'
    }
  ] as {
    title: string;
    issuer: string;
    year?: string;
    url?: string;
    image?: string;
    file?: string;
    pdf?: string;
    issued?: string;
    kind?: string;
  }[],
  resumePdf: '/resume.pdf',
  vaptReportPdf: '/credentials/VAPT-Report.pdf',
  contactFormEndpoint: ''
};
