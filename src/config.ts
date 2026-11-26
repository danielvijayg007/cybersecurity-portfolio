
/**
 * CYBERSECURITY PORTFOLIO CONFIGURATION
 * Personal information, education, certifications,
 * professional links, and downloadable documents.
 *
 * IMPORTANT:
 * Do not store passwords, API keys or private data here.
 */

export const portfolioConfig = {

  // ======================================
  // PERSONAL INFORMATION
  // ======================================

  fullName: 'DANIEL VIJAY GORREMACHU',

  shortName: 'DANIEL GORREMACHU',

  role: 'Cybersecurity & VAPT Practitioner',

  subtitle:
    'Cybersecurity Enthusiast / VAPT / Security Operations',

  email: 'danielvijayg.off@gmail.com',

  linkedIn:
    'https://www.linkedin.com/in/danielvijayg007/',

  github:
    'https://github.com/danielvijayg007',

  location: 'BALLARI, KARNATAKA, INDIA',


  // ======================================
  // EDUCATION
  // ======================================

  education: {
    qualification:
      'MCA (Master of Computer Applications)',

    institution:
      'KARNATAK UNIVERSITY, DHARWAD',

    graduationYear: '2024',

    training:
      'Cybersecurity With GenAI, NIIT'
  },


  // ======================================
  // MCA DEGREE CERTIFICATE
  // ======================================

  degreeCredential: {
    title: 'Master of Computer Applications',

    university: 'Karnatak University, Dharwad',

    examination: 'October 2024',

    classification: 'First Class',

    conferralDate: '23 April 2026',

    image: '/credentials/mca-degree-public.webp',

    pdf: '/credentials/mca-degree-public.pdf',

    url: ''
  },


  // ======================================
  // CERTIFICATIONS AND DIGITAL BADGES
  // ======================================

  certifications: [

    // ----------------------------------
    // NIIT CYBERSECURITY WITH GENAI
    // ----------------------------------

    {
      title: 'Cybersecurity with GenAI',

      issuer: 'NIIT',

      year: '2026',

      kind: 'Professional Training',

      image: '/credentials/niit-cybersecurity.png',

      pdf: '/credentials/niit-cybersecurity.pdf',

      url: ''
    },


    // ----------------------------------
    // CISCO COURSE CERTIFICATE
    // ----------------------------------

    {
      title: 'Introduction to Cybersecurity',

      issuer: 'Cisco Networking Academy',

      year: '2025',

      kind: 'Course Certificate',

      image: '/credentials/cisco-certificate.png',

      pdf: '/credentials/Cisco%20Certificate.pdf',

      url: ''
    },


    // ----------------------------------
    // CISCO DIGITAL BADGE
    // ----------------------------------

    {
      title: 'Introduction to Cybersecurity',

      issuer: 'Cisco Networking Academy',

      year: '2025',

      kind: 'Digital Badge',

      image: '/credentials/cisco-badge.png',

      url: ''
    },


    // ----------------------------------
    // OPSWAT DIGITAL BADGE
    // ----------------------------------

    {
      title:
        'Introduction to Critical Infrastructure Protection (ICIP)',

      issuer: 'OPSWAT',

      year: '2025',

      kind: 'Digital Badge',

      image: '/credentials/opswat-icip-badge.png',

      url: ''
    },


    // ----------------------------------
    // PYTHON USING AI WORKSHOP
    // ----------------------------------

    {
      title: 'Python Using AI Workshop',

      issuer: 'AI FOR TECHIES',

      year: '2025',

      issued: '21 December 2025',

      kind: 'Workshop Completion',

      image:
        '/credentials/python-using-ai-workshop.png',

      file:
        '/credentials/python-using-ai-workshop.png',

      url: ''
    }

  ] as {
    title: string;
    issuer: string;
    year: string;
    issued?: string;
    kind?: string;
    image?: string;
    file?: string;
    pdf?: string;
    url?: string;
  }[],


  // ======================================
  // RESUME
  // ======================================

  resumePdf: '/resume.pdf',


  // ======================================
  // VAPT CAPSTONE REPORT
  // ======================================

  vaptReportPdf: '',


  // ======================================
  // CONTACT FORM
  // ======================================

  contactFormEndpoint: ''

};
