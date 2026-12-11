import type { Evidence, Finding, Phase, Project, SkillGroup, Tool } from './types';

export const skillGroups: SkillGroup[] = [
  { title: 'Offensive Security', icon: 'crosshair', description: 'Discovery, controlled validation and impact analysis', skills: ['Vulnerability assessment', 'Penetration testing methodology', 'Network enumeration', 'Service discovery', 'Web security testing', 'SQL injection testing', 'Local File Inclusion testing', 'Controlled exploitation'] },
  { title: 'Defensive Security', icon: 'shield', description: 'Endpoint visibility, validation and remediation', skills: ['Security monitoring concepts', 'Windows event log analysis', 'Wazuh agent configuration', 'Antivirus detection validation', 'Security hardening', 'Vulnerability remediation','Phishing email analysis','Email authentication analysis','Indicator of compromise extraction','Threat intelligence analysis','Risk scoring'] },
  { title: 'Digital Forensics', icon: 'scan', description: 'Artifact analysis and repeatable evidence handling', skills: ['Memory forensics concepts', 'Volatility Framework', 'Evidence acquisition concepts', 'SHA-256 integrity verification', 'Forensic documentation'] },
  { title: 'Network Security', icon: 'network', description: 'Packet-level analysis and virtual infrastructure', skills: ['Wireshark', 'TCP/IP analysis', 'Network traffic inspection', 'Network troubleshooting', 'Virtual network configuration'] },
  { title: 'Security Governance', icon: 'book', description: 'Framework-informed analysis and reporting', skills: ['NIST Cybersecurity Framework', 'NIST SP 800-53', 'CIS Critical Security Controls', 'ISO/IEC 27001 familiarity', 'OWASP Web Security Testing Guide', 'MITRE ATT&CK familiarity'] }
];

export const tools: Tool[] = [
  { name: 'Kali Linux', group: 'Assessment environment', icon: 'terminal' },
  { name: 'Nmap', group: 'Network discovery', icon: 'radar' },
  { name: 'Nessus', group: 'Vulnerability scanning', icon: 'scan' },
  { name: 'Metasploit', group: 'Controlled testing', icon: 'crosshair' },
  { name: 'SQLmap', group: 'Web assessment', icon: 'code' },
  { name: 'Wireshark', group: 'Traffic analysis', icon: 'activity' },
  { name: 'Wazuh', group: 'Agent configuration / troubleshooting', icon: 'shield' },
  { name: 'Volatility', group: 'Memory forensics', icon: 'memory' },
  { name: 'Avast Antivirus', group: 'Detection validation', icon: 'shield-check' },
  { name: 'Hyper-V', group: 'Virtualization', icon: 'boxes' },
  { name: 'Windows Event Viewer', group: 'Log analysis', icon: 'file-text' },
  { name: 'Linux CLI', group: 'Command-line workflow', icon: 'terminal' },
  { name: 'GNS3', group: 'Network simulation', icon: 'network' },
  { name: 'Aircrack-ng', group: 'Wireless capture analysis', icon: 'wifi' },
  { name: 'Splunk SOAR', group: 'Playbook design / simulation only', note: 'Conceptual', icon: 'workflow' },
  { name: 'Python', group: 'Security tool development', icon: 'code' },
  { name: 'Email Parsing', group: 'Phishing analysis', icon: 'mail' },
  { name: 'MITRE ATT&CK', group: 'Threat technique mapping', icon: 'shield' }

];

export const workflow = [
  { title: 'Lab setup', subtitle: 'Scope & connectivity', description: 'Isolated virtual targets, tool preparation, network configuration and documented authorization boundaries.' },
  { title: 'Reconnaissance', subtitle: 'Identify assets', description: 'Host reachability, exposed services, protocol inspection and enumeration within the lab.' },
  { title: 'Vulnerability assessment', subtitle: 'Evaluate exposure', description: 'Nmap/Nessus observations and review of potentially vulnerable configurations and applications.' },
  { title: 'Controlled validation', subtitle: 'Test selected issues', description: 'Bounded testing against Metasploitable, DVWA and Mutillidae with a focus on reproducible evidence.' },
  { title: 'Forensic analysis', subtitle: 'Examine artifacts', description: 'Memory evidence, packet captures, documented observations and SHA-256 integrity checking.' },
  { title: 'Monitoring', subtitle: 'Review signals', description: 'Windows Event Viewer, Wazuh agent configuration and EICAR antivirus detection checks; ingestion gaps noted.' },
  { title: 'Risk reporting', subtitle: 'Translate findings', description: 'Consolidated findings, impact-based prioritization, mitigation options and a structured technical report.' }
];

export const phases: Phase[] = [
  { number: '01', title: 'Laboratory architecture & configuration', summary: 'Created a reproducible assessment environment under resource constraints.', methods: ['Hyper-V based Kali Linux, Windows 7 and Metasploitable 2 VMs', 'Virtual network setup, reachability checks and troubleshooting', 'Phased execution to accommodate a two-VM operating limit'], outcome: 'Configured a controlled test environment; individual targets were brought online as needed.' },
  { number: '02', title: 'Network scanning & vulnerability assessment', summary: 'Investigated exposed hosts, ports and services.', methods: ['Nmap discovery and service-enumeration exercises', 'Nessus scanning workflow and review of observed findings', 'Version and service exposure assessment'], outcome: 'Collected scan-oriented lab evidence and identified candidate weaknesses without asserting unverified vulnerability totals.' },
  { number: '03', title: 'Controlled exploitation', summary: 'Tested selected Metasploitable services in an authorized lab.', methods: ['Reviewed VSFTPD 2.3.4 exposure', 'Connected to the intentionally exposed root bind shell on TCP 1524', 'Used whoami / id to inspect access level'], outcome: 'Root identity evidence was documented for the exposed bind shell; VSFTPD exploit success is not separately claimed.' },
  { number: '04', title: 'Web application security', summary: 'Investigated vulnerable training applications and response behavior.', methods: ['DVWA Local File Inclusion testing with /etc/hostname output', 'Mutillidae SQLi baseline and response comparisons', 'SQLmap request-based testing and Boolean/time-delay exercises'], outcome: 'Captured LFI and SQLi testing evidence; no data extraction or broader compromise is implied.' },
  { number: '05', title: 'Windows security assessment', summary: 'Assessed an unsupported Windows 7 lab target.', methods: ['Local users, groups, privileges and password policy review', 'SMB and exposed-service risk evaluation', 'Patch and hardening prioritization'], outcome: 'Documented the material risk of unsupported Windows 7 and reviewed security configurations; individual weaknesses require evidence.' },
  { number: '06', title: 'Digital forensics & network analysis', summary: 'Reviewed memory and network evidence.', methods: ['Volatility exercises using Practice_1.vmem', 'Wireshark protocol/packet inspection', 'Evidence naming, documentation and integrity practices'], outcome: 'Produced process-oriented forensic and traffic-analysis evidence; unsupported artifact findings are not claimed.' },
  { number: '07', title: 'Security monitoring & detection', summary: 'Explored Windows logs, endpoint detection and SIEM agent setup.', methods: ['Wazuh agent installation, configuration and troubleshooting', 'Local Windows Event Viewer review, including Event ID 4625', 'EICAR test-file detection and Avast quarantine validation'], outcome: 'Windows log observations and antivirus detection were seen locally. Reliable Wazuh event ingestion was not fully verified.' },
  { number: '08', title: 'Security automation & compliance', summary: 'Designed a defensible simulated phishing-response workflow.', methods: ['Simulated phishing incident INC-001', 'Sender/URL extraction, reputation checks and decision branches', 'NIST-to-SOAR capability coverage and gap mapping'], outcome: 'Produced a conceptual playbook and compliance analysis; no deployed, running SOAR automation is claimed.' },
  { number: '09', title: 'Risk assessment & reporting', summary: 'Translated observations into an evidence-led VAPT report.', methods: ['Findings consolidation and severity review', 'Remediation priorities and security recommendations', 'SHA-256 evidence-integrity verification and screenshot documentation'], outcome: 'Compiled a structured lab VAPT narrative with evidence limitations explicitly separated from confirmed observations.' }
];

export const findings: Finding[] = [
  { id: 'F-01', name: 'Exposed root bind shell', severity: 'Critical', status: 'Validated in lab', component: 'Metasploitable 2 · TCP 1524', evidence: 'A connection to the exposed service returned root-level identity in whoami / id output.', impact: 'An unauthenticated root shell can give a connected actor complete control of the affected test host.', remediation: 'Remove intentionally vulnerable services; isolate training systems; verify no root shell is listening in non-lab networks.', reference: 'CIS Control 12 · NIST SI-2 / CM-7' },
  { id: 'F-02', name: 'VSFTPD 2.3.4 exposure', severity: 'Critical', status: 'Version/risk reviewed; exploit not independently confirmed', component: 'Metasploitable 2 · FTP service', evidence: 'The lab assessment reviewed the historically vulnerable VSFTPD 2.3.4 service/version. Separate compromise via this service is not asserted.', impact: 'Certain compromised VSFTPD 2.3.4 distributions have a backdoor risk; applicability requires validation.', remediation: 'Remove the service if unnecessary, upgrade to a trusted maintained build, restrict access and verify package provenance.', reference: 'CVE-2011-2523 · NIST SI-2' },
  { id: 'F-03', name: 'SQL injection test behavior', severity: 'Impact-dependent', status: 'Testing evidence recorded; impact bounded', component: 'Mutillidae training web application', evidence: 'Baseline, Boolean-style and time-delay response comparisons were captured; SQLmap request-based workflow was exercised.', impact: 'Injection can potentially expose or modify database information; no extracted records are claimed here.', remediation: 'Use parameterized queries, server-side input handling, least-privilege database accounts and negative security tests.', reference: 'OWASP WSTG-INPV-05 · CWE-89' },
  { id: 'F-04', name: 'Local File Inclusion', severity: 'Impact-dependent', status: 'Observed in training app', component: 'DVWA · file inclusion parameter', evidence: 'An LFI test returned /etc/hostname content in the deliberately vulnerable lab application.', impact: 'Improper file path handling may disclose sensitive local files depending on execution context and permissions.', remediation: 'Remove dynamic filesystem includes where possible; use strict allowlists, canonicalization and least privilege.', reference: 'OWASP WSTG-INPV-11 · CWE-98' },
  { id: 'F-05', name: 'Unsupported operating system', severity: 'High', status: 'Verified platform exposure', component: 'Windows 7 SP1 laboratory VM', evidence: 'Windows 7 SP1 was used as an intentionally legacy security-assessment target.', impact: 'Unsupported systems do not receive standard security fixes and are exposed to known weaknesses.', remediation: 'Migrate to a supported OS. Until migration, isolate the host, minimize services and apply available mitigations.', reference: 'CIS Control 7 · NIST SI-2' },
  { id: 'F-06', name: 'Excessive service exposure', severity: 'High', status: 'Lab exposure reviewed', component: 'Metasploitable 2 network services', evidence: 'Scanning and service review identified intentionally exposed attack surfaces; a specific open-port count is not asserted.', impact: 'Unnecessary reachable services increase attack paths and operational risk.', remediation: 'Remove unused services, apply default-deny segmentation, inventory listening ports and reassess after changes.', reference: 'CIS Controls 4, 12 · NIST CM-7' },
  { id: 'F-07', name: 'Windows configuration weaknesses', severity: 'Needs verification', status: 'Control review performed; item-level findings require screenshots', component: 'Windows 7 local security policy / accounts', evidence: 'Account, group, privilege and password policy checks were performed; no unsupported configuration value is stated.', impact: 'Weak access policies may facilitate misuse or credential attacks where misconfiguration is actually present.', remediation: 'Compare observed settings with a suitable CIS baseline; use least privilege, strong authentication and verified hardening.', reference: 'CIS Controls 4, 5, 6 · NIST AC-2' }
];

/** Evidence images below are sanitized screenshots extracted from the submitted VAPT report. Empty paths remain honest placeholders where a publishable screenshot was not available. */
export const evidence: Evidence[] = [
  { id: 'EV-01', title: 'Network discovery & service enumeration', description: 'Nmap service-enumeration output from the authorized Metasploitable 2 lab.', category: 'Assessment', file: '/evidence/ev-01-nmap-service-enumeration.webp', icon: 'radar' },
  { id: 'EV-02', title: 'Nessus vulnerability scan review', description: 'Nessus findings are discussed in the report, but a clean, publishable scan screenshot is not attached here.', category: 'Assessment', file: '', icon: 'scan' },
  { id: 'EV-03', title: 'Metasploitable web interface', description: 'Lab target landing page used during the assessment; screenshot not yet published.', category: 'Exploitation', file: '', icon: 'globe' },
  { id: 'EV-04', title: 'Root-level access validation', description: 'whoami / id output showing root identity from the exposed TCP 1524 bind shell in the lab. This is distinct from the FTP service test.', category: 'Exploitation', file: '/evidence/ev-04-root-access-validation.webp', icon: 'terminal' },
  { id: 'EV-05', title: 'DVWA Local File Inclusion', description: 'The report documents an /etc/hostname disclosure result; the available screenshot does not clearly show the returned file content, so no image is published for this item.', category: 'Web testing', file: '', icon: 'file-code' },
  { id: 'EV-06', title: 'Mutillidae SQLi baseline', description: 'Baseline request and response used for controlled comparison; a sanitized screenshot is still needed.', category: 'Web testing', file: '', icon: 'code' },
  { id: 'EV-07', title: 'SQLmap test output', description: 'SQLmap output is documented in the report, but the available capture includes session and test values that should be sanitized before publication.', category: 'Web testing', file: '', icon: 'terminal' },
  { id: 'EV-08', title: 'Blind SQLi timing comparison', description: 'Baseline and delayed-response evidence is described in the report; a clean comparison image is still needed.', category: 'Web testing', file: '', icon: 'clock' },
  { id: 'EV-09', title: 'Windows local security policy', description: 'Account, password and rights settings were reviewed; publish a sanitized settings screenshot when available.', category: 'Endpoint', file: '', icon: 'settings' },
  { id: 'EV-10', title: 'Volatility memory analysis', description: 'Volatility windows.pstree output from the Practice_1.vmem analysis workflow.', category: 'Forensics', file: '/evidence/ev-10-volatility-process-tree.webp', icon: 'memory' },
  { id: 'EV-11', title: 'Wireshark protocol inspection', description: 'Packet-list screenshot showing DNS and browser-related protocol observations in the lab capture.', category: 'Forensics', file: '/evidence/ev-11-wireshark-packet-analysis.webp', icon: 'activity' },
  { id: 'EV-12', title: 'Event Viewer · Event ID 4625', description: 'Windows Security log evidence showing failed-logon Event ID 4625. This is local endpoint evidence, not proof of a Wazuh alert.', category: 'Monitoring', file: '/evidence/ev-12-event-id-4625.webp', icon: 'list' },
  { id: 'EV-13', title: 'Wazuh agent status', description: 'Dashboard snapshot showing one active and one disconnected agent (50% coverage at capture time); it does not prove complete event ingestion.', category: 'Monitoring', file: '/evidence/ev-13-wazuh-agent-status.webp', icon: 'shield' },
  { id: 'EV-14', title: 'SHA-256 integrity verification', description: 'The report records successful checks for selected files, but the source capture exposes local paths; a clean publishable screenshot is still needed.', category: 'Reporting', file: '', icon: 'fingerprint' },
  { id: 'EV-15', title: 'Risk classification & remediation', description: 'Risk-prioritization table is present in the report; a separate screenshot is not attached.', category: 'Reporting', file: '', icon: 'chart' },
  { id: 'EV-16', title: 'Stored XSS validation', description: 'DVWA stored-XSS test produced the expected browser alert in the intentionally vulnerable lab application.', category: 'Web testing', file: '/evidence/ev-16-stored-xss-alert.webp', icon: 'code' },
  { id: 'EV-17', title: 'VSFTPD 2.3.4 NSE validation', description: 'Nmap ftp-vsftpd-backdoor script output reported the lab service as vulnerable and showed root identity output. The separate Metasploit attempt is not represented as a successful session.', category: 'Exploitation', file: '/evidence/ev-17-vsftpd-nse-validation.webp', icon: 'terminal' }
];

export const projects: Project[] = [
  { id: '01', title: 'Wireless security analysis', category: 'Network', kicker: 'Capture analysis · WEP', problem: 'A captured wireless exchange needed assessment in a controlled learning exercise.', objective: 'Analyze the provided capture and understand historical WEP security weaknesses.', tools: ['Aircrack-ng', 'Wireshark', 'Kali Linux'], methods: ['Reviewed a provided wireless capture', 'Filtered target SSID traffic in Wireshark', 'Used Aircrack-ng on the training data'], outcome: 'Completed the lab capture-analysis/key-recovery exercise; recovered secrets are not published.', skills: ['802.11 analysis', 'Packet filtering', 'Evidence interpretation'], evidenceIds: ['EV-11'], icon: 'wifi' },
  { id: '02', title: 'Network vulnerability scanning', category: 'Offensive', kicker: 'Reconnaissance · Exposure', problem: 'Reachable services can reveal unnecessary exposure and legacy risk.', objective: 'Develop a repeatable method for discovery and vulnerability review.', tools: ['Nmap', 'Nessus', 'Kali Linux'], methods: ['Host and port discovery', 'Service enumeration and scan review', 'Recorded reachability and scan limitations'], outcome: 'Collected network scan evidence while distinguishing identified services from confirmed exploits.', skills: ['Enumeration', 'Vulnerability triage', 'Scope discipline'], evidenceIds: ['EV-01','EV-02','EV-04','EV-17'], icon: 'radar' },
  { id: '03', title: 'Web application security testing', category: 'Offensive', kicker: 'DVWA · Mutillidae', problem: 'Intentionally vulnerable training apps require impact-aware input validation assessment.', objective: 'Observe LFI and SQLi behavior using repeatable test cases.', tools: ['DVWA', 'Mutillidae', 'SQLmap'], methods: ['LFI file-read validation', 'Baseline and Boolean/time-based response comparison', 'Request-based SQLmap test workflow'], outcome: 'Documented /etc/hostname LFI output and SQLi testing evidence; no database exfiltration claimed.', skills: ['OWASP testing', 'Evidence comparison', 'Mitigation advice'], evidenceIds: ['EV-05','EV-06','EV-07','EV-08','EV-16'], icon: 'code' },
  { id: '04', title: 'Windows endpoint security assessment', category: 'Defensive', kicker: 'Accounts · Policies · Logs', problem: 'Legacy endpoints may have unsupported software and risky local settings.', objective: 'Inspect account permissions, password policy and security-relevant events.', tools: ['Windows 7', 'Event Viewer', 'Local Security Policy'], methods: ['Account / group / privilege inspection', 'Password policy review and SMB risk considerations', 'Local Event ID 4625 analysis'], outcome: 'Recorded legacy Windows exposure and local failed-logon log evidence; specific policy gaps remain evidence-dependent.', skills: ['Endpoint review', 'Security baselines', 'Log interpretation'], evidenceIds: ['EV-09','EV-12'], icon: 'laptop' },
  { id: '05', title: 'Digital forensic investigation', category: 'Forensics', kicker: 'Memory · Integrity', problem: 'Digital artifacts must be examined without losing provenance or evidence integrity.', objective: 'Practice memory-analysis workflow and digest-based verification.', tools: ['Volatility', 'Wireshark', 'SHA-256 utilities'], methods: ['Worked with Practice_1.vmem', 'Reviewed packet/protocol observations', 'Compared SHA-256 digests for evidence verification'], outcome: 'Documented the analysis workflow and checksum integrity validation, without inventing memory artifacts.', skills: ['Memory forensics', 'Integrity checks', 'Documentation'], evidenceIds: ['EV-10','EV-11','EV-14'], icon: 'fingerprint' },
  { id: '06', title: 'SIEM monitoring & detection', category: 'Defensive', kicker: 'Wazuh · Event 4625', problem: 'Endpoint events need reliable collection before centralized detection claims can be made.', objective: 'Configure an agent, examine local log artifacts and troubleshoot ingestion.', tools: ['Wazuh', 'Windows Event Viewer', 'Avast'], methods: ['Wazuh agent setup and rule configuration', 'Event ID 4625 local examination', 'EICAR test detection / Avast quarantine'], outcome: 'Observed local Windows events and EICAR quarantine; end-to-end Wazuh alert ingestion was not confirmed.', skills: ['Event investigation', 'Agent troubleshooting', 'Detection validation'], evidenceIds: ['EV-12','EV-13'], icon: 'shield' },
  { id: '07', title: 'Phishing response playbook design', category: 'Governance', kicker: 'SOAR simulation · NIST', problem: 'Phishing investigations benefit from a consistent, reviewable decision workflow.', objective: 'Design a safe automation concept and identify relevant security-control coverage.', tools: ['Splunk SOAR concepts', 'NIST SP 800-53', 'Decision logic'], methods: ['Defined simulated incident INC-001', 'Designed extraction, enrichment, branch and notification steps', 'Mapped NIST controls to SOAR capabilities and gaps'], outcome: 'Produced a simulated/conceptual playbook; it was not deployed as functioning production automation.', skills: ['IR workflows', 'Security controls', 'Playbook design'], evidenceIds: [], icon: 'workflow' },
  { id: '08',
    title: 'PhishLens — Phishing Email Analyzer',
    category: 'Defensive',
    kicker: 'Email security · Threat detection',
    problem: 'Phishing emails use deceptive sender information, suspicious links and malicious attachments to trick users into revealing information or executing harmful content.',
    objective: 'Build a Python-based analyzer that examines email messages, identifies suspicious indicators and presents findings in a structured risk assessment.',
    tools: [
      'Python',
      'Email parsing',
      'IOC extraction',
      'MITRE ATT&CK'
    ],
    methods: [
      'Parsed uploaded .eml email files and extracted message information',
      'Checked SPF, DKIM and DMARC authentication indicators',
      'Analyzed sender mismatches, suspicious URLs, lookalike domains and risky attachments',
      'Extracted indicators of compromise, including domains, IP addresses and SHA-256 hashes',
      'Calculated a risk score from 0–100 and assigned LOW, MEDIUM or HIGH risk levels',
      'Mapped phishing techniques to MITRE ATT&CK T1566.001 and T1566.002',
      'Generated CSV, JSON, HTML and PDF analysis reports',
      'Created 13 unit tests and refined email parsing behavior'
    ],
    outcome: 'Developed a phishing email analysis workflow with risk scoring, indicator extraction, authentication checks, MITRE ATT&CK mapping and multiple report formats.',
    skills: [
      'Phishing analysis',
      'Email security',
      'Python programming',
      'Threat detection',
      'IOC extraction',
      'Risk assessment',
      'MITRE ATT&CK'
    ],
    evidenceIds: [],
    icon: 'mail'
  }


];
