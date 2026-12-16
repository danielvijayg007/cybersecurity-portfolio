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
  { number: '02', title: 'Network scanning & vulnerability assessment', summary: 'Investigated exposed hosts, ports and services.', methods: ['Nmap discovery and service-enumeration exercises', 'Nessus scanning workflow and review of observed findings', 'Version and service exposure assessment'], outcome: 'Nessus basic network scan of the Windows 7 host summarised as 2 Critical, 2 High, 6 Medium, 1 Low and 35 Info results; the unsupported-OS finding was rated Critical (CVSS 10.0).' },
  { number: '03', title: 'Controlled exploitation', summary: 'Tested selected Metasploitable services in an authorized lab.', methods: ['Reviewed VSFTPD 2.3.4 exposure', 'Connected to the intentionally exposed root bind shell on TCP 1524', 'Used whoami / id to inspect access level'], outcome: 'Root identity evidence was documented for the exposed bind shell; VSFTPD exploit success is not separately claimed.' },
  { number: '04', title: 'Web application security', summary: 'Investigated vulnerable training applications and response behavior.', methods: ['DVWA Local File Inclusion testing with /etc/hostname output', 'Mutillidae SQLi baseline and response comparisons', 'SQLmap request-based testing and Boolean/time-delay exercises'], outcome: 'Reproduced LFI (/etc/hostname), SQLi authentication bypass, Boolean and time-based blind SQLi, and verbose SQL error disclosure in intentionally vulnerable apps. Testing stopped at proof of concept.' },
  { number: '05', title: 'Windows security assessment', summary: 'Assessed an unsupported Windows 7 lab target.', methods: ['Local users, groups, privileges and password policy review', 'SMB and exposed-service risk evaluation', 'Patch and hardening prioritization'], outcome: 'Documented unsupported Windows 7 (Nessus Critical) and a weak local password policy (no minimum length, no complexity, no history).' },
  { number: '06', title: 'Digital forensics & network analysis', summary: 'Reviewed memory and network evidence.', methods: ['Volatility exercises using Practice_1.vmem', 'Wireshark protocol/packet inspection', 'Evidence naming, documentation and integrity practices'], outcome: 'Produced process-oriented forensic and traffic-analysis evidence; unsupported artifact findings are not claimed.' },
  { number: '07', title: 'Security monitoring & detection', summary: 'Explored Windows logs, endpoint detection and SIEM agent setup.', methods: ['Wazuh agent installation, configuration and troubleshooting', 'Local Windows Event Viewer review, including Event ID 4625', 'EICAR test-file detection and Avast quarantine validation'], outcome: 'Windows log observations and antivirus detection were seen locally. Reliable Wazuh event ingestion was not fully verified.' },
  { number: '08', title: 'Security automation & compliance', summary: 'Designed a defensible simulated phishing-response workflow.', methods: ['Simulated phishing incident INC-001', 'Sender/URL extraction, reputation checks and decision branches', 'NIST-to-SOAR capability coverage and gap mapping'], outcome: 'Produced a conceptual playbook and compliance analysis; no deployed, running SOAR automation is claimed.' },
  { number: '09', title: 'Risk assessment & reporting', summary: 'Translated observations into an evidence-led VAPT report.', methods: ['Findings consolidation and severity review', 'Remediation priorities and security recommendations', 'SHA-256 evidence-integrity verification and screenshot documentation'], outcome: 'Compiled a structured lab VAPT narrative with evidence limitations explicitly separated from confirmed observations.' }
];

export const findings: Finding[] = [
  { id: 'F-01', name: 'Exposed root bind shell', severity: 'Critical', status: 'Validated in lab', component: 'Metasploitable 2 · TCP 1524', evidence: 'A connection to the exposed service returned root-level identity in whoami / id output.', impact: 'An unauthenticated root shell can give a connected actor complete control of the affected test host.', remediation: 'Remove intentionally vulnerable services; isolate training systems; verify no root shell is listening in non-lab networks.', reference: 'CIS Control 12 · NIST SI-2 / CM-7' },
  { id: 'F-02', name: 'VSFTPD 2.3.4 exposure', severity: 'Critical', status: 'Version/risk reviewed; exploit not independently confirmed', component: 'Metasploitable 2 · FTP service', evidence: 'The lab assessment reviewed the historically vulnerable VSFTPD 2.3.4 service/version. Separate compromise via this service is not asserted.', impact: 'Certain compromised VSFTPD 2.3.4 distributions have a backdoor risk; applicability requires validation.', remediation: 'Remove the service if unnecessary, upgrade to a trusted maintained build, restrict access and verify package provenance.', reference: 'CVE-2011-2523 · NIST SI-2' },
  { id: 'F-03', name: 'SQL injection: authentication bypass', severity: 'High', status: 'Validated in lab (error-based, Boolean and time-based)', component: 'Mutillidae 2.1.19 · account lookup / login', evidence: "A baseline login failed normally. The payload admin'# returned the seeded admin account record without a valid password. admin' AND 1=1 # returned the record while admin' AND 1=2 # returned a login error, and a SLEEP(3) payload delayed the response by about 3 s. One seeded lab account record was returned; no further database enumeration was performed.", impact: 'Unsanitized input reaches the SQL query, which can allow login bypass and disclosure or modification of database content.', remediation: 'Use parameterized queries, server-side input handling, least-privilege database accounts and negative security tests.', reference: 'OWASP WSTG-INPV-05 · CWE-89' },
  { id: 'F-04', name: 'Local File Inclusion', severity: 'Impact-dependent', status: 'Observed in training app', component: 'DVWA · file inclusion parameter', evidence: 'An LFI test returned /etc/hostname content in the deliberately vulnerable lab application.', impact: 'Improper file path handling may disclose sensitive local files depending on execution context and permissions.', remediation: 'Remove dynamic filesystem includes where possible; use strict allowlists, canonicalization and least privilege.', reference: 'OWASP WSTG-INPV-11 · CWE-98' },
  { id: 'F-05', name: 'Unsupported operating system', severity: 'Critical', status: 'Validated by Nessus scan', component: 'Windows 7 Ultimate laboratory VM', evidence: 'Nessus plugin 108797 (Unsupported Windows OS) rated the host Critical, CVSS v3.0 base score 10.0, and reported the installed Windows 7 Ultimate as not supported by the vendor.', impact: 'Unsupported systems do not receive standard security fixes and are exposed to known weaknesses.', remediation: 'Migrate to a supported OS. Until migration, isolate the host, minimize services and apply available mitigations.', reference: 'Nessus 108797 · CIS Control 7 · NIST SI-2' },
  { id: 'F-06', name: 'Excessive service exposure', severity: 'High', status: 'Lab exposure reviewed', component: 'Metasploitable 2 network services', evidence: 'Scanning and service review identified intentionally exposed attack surfaces; a specific open-port count is not asserted.', impact: 'Unnecessary reachable services increase attack paths and operational risk.', remediation: 'Remove unused services, apply default-deny segmentation, inventory listening ports and reassess after changes.', reference: 'CIS Controls 4, 12 · NIST CM-7' },
  { id: 'F-07', name: 'Weak local password policy', severity: 'Medium', status: 'Verified in Local Security Policy', component: 'Windows 7 · Account Policies > Password Policy', evidence: 'The policy showed minimum password length 0, complexity requirements disabled and password history 0 (maximum age 42 days).', impact: 'Short or empty passwords make local accounts easy to guess or brute force.', remediation: 'Set a minimum length of 14 or more, enable complexity, enforce password history and an account lockout threshold.', reference: 'CIS Control 5 · NIST IA-5' },
  { id: 'F-08', name: 'Verbose SQL error disclosure', severity: 'Medium', status: 'Observed in training app', component: 'Mutillidae 2.1.19 · user-info.php', evidence: 'A malformed input produced a MySQL syntax error that displayed the full SQL query, the script path and the line number.', impact: 'Error details reveal query structure and file paths, which helps an attacker refine injection attempts.', remediation: 'Disable detailed errors in production, log them server-side and return a generic message.', reference: 'OWASP WSTG-ERRH-01 · CWE-209' }
];

/** Evidence images are sanitized screenshots from the lab work. Items without a publishable screenshot are omitted; pending: SQLmap run output, risk/remediation table, Wazuh alert, Account Lockout Policy, Burp Suite. */
export const evidence: Evidence[] = [
  { id: 'EV-01', title: 'Network discovery & service enumeration', description: 'Nmap service-enumeration output from the authorized Metasploitable 2 lab.', category: 'Assessment', file: '/evidence/ev-01-nmap-service-enumeration.webp', icon: 'radar' },
  { id: 'EV-02', title: 'Nessus scan summary (Windows 7 host)', description: 'Host view of the Nessus basic network scan: 2 Critical, 2 High, 6 Medium, 1 Low and 35 Info results on the lab Windows 7 VM.', category: 'Assessment', file: '/evidence/ev-02-nessus-scan-summary.webp', icon: 'scan' },
  { id: 'EV-20', title: 'Nessus: unsupported Windows OS (plugin 108797)', description: 'Critical, CVSS v3.0 10.0. Output states Microsoft Windows 7 Ultimate is installed and not supported. Supports finding F-05.', category: 'Assessment', file: '/evidence/ev-20-nessus-unsupported-windows.webp', icon: 'scan' },
  { id: 'EV-21', title: 'Nessus: Capstone_Project scan', description: 'Earlier scan of the same host: 18 results, 1 Critical (unsupported Windows OS), the rest informational. Credentials were not provided to the scanner.', category: 'Assessment', file: '/evidence/ev-21-nessus-capstone-scan.webp', icon: 'scan' },
  { id: 'EV-04', title: 'Root-level access validation', description: 'whoami / id output showing root identity from the exposed TCP 1524 bind shell in the lab. This is distinct from the FTP service test.', category: 'Exploitation', file: '/evidence/ev-04-root-access-validation.webp', icon: 'terminal' },
  { id: 'EV-17', title: 'VSFTPD 2.3.4 NSE validation', description: 'Nmap ftp-vsftpd-backdoor script output reported the lab service as vulnerable and showed root identity output. The separate Metasploit attempt is not represented as a successful session.', category: 'Exploitation', file: '/evidence/ev-17-vsftpd-nse-validation.webp', icon: 'terminal' },
  { id: 'EV-05', title: 'DVWA Local File Inclusion', description: 'Traversal in the page parameter returned the contents of /etc/hostname (metasploitable-web), and the PHP header warnings confirm the file was included by the application.', category: 'Web testing', file: '/evidence/ev-05-dvwa-lfi-hostname.webp', icon: 'file-code' },
  { id: 'EV-06', title: 'Mutillidae SQLi baseline', description: 'A normal failed login with a throwaway username returns the standard authentication error. Used as the comparison point.', category: 'Web testing', file: '/evidence/ev-06-mutillidae-sqli-baseline.webp', icon: 'code' },
  { id: 'EV-18', title: 'Mutillidae SQL error disclosure', description: 'A malformed input produced a MySQL syntax error that reveals the executed query, script path and line number (CWE-209).', category: 'Web testing', file: '/evidence/ev-18-mutillidae-sql-error.webp', icon: 'code' },
  { id: 'EV-19', title: 'Mutillidae SQLi authentication bypass', description: 'The payload admin\'# returned the seeded admin account record (default Mutillidae lab credentials) with an arbitrary password.', category: 'Web testing', file: '/evidence/ev-19-mutillidae-auth-bypass.webp', icon: 'code' },
  { id: 'EV-08', title: 'Boolean-based SQLi: true vs false', description: 'admin\' AND 1=1 # returns the account record, while admin\' AND 1=2 # returns a login error. The differing responses show the input is evaluated by the database.', category: 'Web testing', file: '/evidence/ev-08-sqli-boolean-true-false.webp', icon: 'clock' },
  { id: 'EV-25', title: 'Time-based blind SQLi', description: 'Browser network capture of a SLEEP(3) payload with about 3.05 s of server wait time. A matching false-condition capture is still to be added.', category: 'Web testing', file: '/evidence/ev-25-sqli-time-based.webp', icon: 'clock' },
  { id: 'EV-16', title: 'Stored XSS validation', description: 'DVWA stored-XSS test produced the expected browser alert in the intentionally vulnerable lab application.', category: 'Web testing', file: '/evidence/ev-16-stored-xss-alert.webp', icon: 'code' },
  { id: 'EV-09', title: 'Windows local password policy', description: 'Local Security Policy shows minimum password length 0, complexity disabled and password history 0 on the Windows 7 lab VM. Supports finding F-07.', category: 'Endpoint', file: '/evidence/ev-09-windows-password-policy.webp', icon: 'settings' },
  { id: 'EV-10', title: 'Volatility memory analysis', description: 'Volatility windows.pstree output from the Practice_1.vmem analysis workflow.', category: 'Forensics', file: '/evidence/ev-10-volatility-process-tree.webp', icon: 'memory' },
  { id: 'EV-11', title: 'Wireshark protocol inspection', description: 'Packet-list screenshot showing DNS and browser-related protocol observations in the lab capture.', category: 'Forensics', file: '/evidence/ev-11-wireshark-packet-analysis.webp', icon: 'activity' },
  { id: 'EV-14', title: 'SHA-256 integrity verification', description: 'sha256sum -c reports OK for the SQLmap output files (log, session.sqlite, target.txt) against a saved hash list.', category: 'Forensics', file: '/evidence/ev-14-sha256-verification.webp', icon: 'fingerprint' },
  { id: 'EV-12', title: 'Event Viewer · Event ID 4625', description: 'Security log filtered to Event ID 4625 shows 23 failed-logon events (Logon Type 3) on victim-PC between 15 and 19 Oct 2026. Local endpoint evidence, not proof of a Wazuh alert.', category: 'Monitoring', file: '/evidence/ev-12-event-id-4625.webp', icon: 'list' },
  { id: 'EV-13', title: 'Wazuh agent status', description: 'Dashboard snapshot showing one active and one disconnected agent (50% coverage at capture time); it does not prove complete event ingestion.', category: 'Monitoring', file: '/evidence/ev-13-wazuh-agent-status.webp', icon: 'shield' },
  { id: 'EV-22', title: 'EICAR detection: Avast quarantine', description: 'Avast Quarantine lists eicar_com.zip, isolated from C:\\Users\\victim\\Desktop on 14 Oct 2026.', category: 'Monitoring', file: '/evidence/ev-22-eicar-avast-quarantine.webp', icon: 'shield-check' },
  { id: 'EV-23', title: 'PhishLens: batch analysis results', description: 'Eight .eml files scored by PhishLens with SPF/DKIM/DMARC results and verdicts. Three synthetic phishing samples scored High; public 2020 samples scored lower, a known limitation of header heuristics.', category: 'Phishing analysis', file: '/evidence/ev-23-phishlens-results.webp', icon: 'mail' },
  { id: 'EV-24', title: 'PhishLens: summary dashboard', description: 'Verdict distribution, most common findings, top defanged link domains and the scoring method (LOW under 30, MEDIUM 30-59, HIGH 60 or more).', category: 'Phishing analysis', file: '/evidence/ev-24-phishlens-dashboard.webp', icon: 'mail' }
];

export const projects: Project[] = [
  {
    id: '09',
    title: 'Vulnerability Assessment & Penetration Testing — Flagship Lab Assessment',
    category: 'Offensive',
    kicker: 'VAPT · Windows · Web applications',
    problem: 'A controlled virtual environment was used to assess exposed services, legacy operating-system risk, intentionally vulnerable web applications and selected endpoint security configurations.',
    objective: 'Conduct a structured, authorized assessment; validate selected observations with reproducible evidence; distinguish confirmed results from incomplete or unverified testing; and document practical remediation.',
    tools: ['Kali Linux', 'Nmap', 'Nessus', 'Metasploitable 2', 'Windows 7', 'DVWA', 'Mutillidae', 'SQLmap', 'Wireshark', 'Volatility', 'Wazuh', 'Hyper-V'],
    methods: [
      'Configured a controlled Hyper-V lab with Kali Linux, Windows 7, Metasploitable 2 and intentionally vulnerable web applications',
      'Performed host discovery, port/service enumeration and Nessus vulnerability-scan review',
      'Validated root-level identity through the intentionally exposed Metasploitable bind shell on TCP 1524; separate VSFTPD exploit success is not claimed',
      'Observed DVWA Local File Inclusion and tested Mutillidae SQL injection behavior using baseline, Boolean and time-based comparisons',
      'Reviewed Windows security settings and locally observed Event ID 4625 failed-logon events',
      'Practiced memory and packet analysis, verified SHA-256 integrity and documented findings with impact-qualified remediation'
    ],
    outcome: 'Produced a structured, evidence-led VAPT case study. Confirmed observations, tool-reported exposure and incomplete validation are explicitly distinguished. End-to-end Wazuh alert ingestion was not fully verified; SQL injection testing stopped at proof of concept and one seeded lab account record.',
    skills: ['Vulnerability assessment', 'Network enumeration', 'Controlled validation', 'Web application testing', 'Windows security review', 'Log analysis', 'Digital forensics', 'Risk-based reporting'],
    evidenceIds: ['EV-01','EV-02','EV-20','EV-21','EV-04','EV-17','EV-05','EV-06','EV-18','EV-19','EV-08','EV-25','EV-16','EV-09','EV-10','EV-11','EV-14','EV-12','EV-13','EV-22'],
    icon: 'shield-check'
  },
  { id: '01', title: 'Wireless security analysis', category: 'Network', kicker: 'Capture analysis · WEP', problem: 'A captured wireless exchange needed assessment in a controlled learning exercise.', objective: 'Analyze the provided capture and understand historical WEP security weaknesses.', tools: ['Aircrack-ng', 'Wireshark', 'Kali Linux'], methods: ['Reviewed a provided wireless capture', 'Filtered target SSID traffic in Wireshark', 'Used Aircrack-ng on the training data'], outcome: 'Completed the lab capture-analysis/key-recovery exercise; recovered secrets are not published.', skills: ['802.11 analysis', 'Packet filtering', 'Evidence interpretation'], evidenceIds: ['EV-11'], icon: 'wifi' },
  { id: '02', title: 'Network vulnerability scanning', category: 'Offensive', kicker: 'Reconnaissance · Exposure', problem: 'Reachable services can reveal unnecessary exposure and legacy risk.', objective: 'Develop a repeatable method for discovery and vulnerability review.', tools: ['Nmap', 'Nessus', 'Kali Linux'], methods: ['Host and port discovery', 'Service enumeration and scan review', 'Recorded reachability and scan limitations'], outcome: 'Collected network scan evidence while distinguishing identified services from confirmed exploits.', skills: ['Enumeration', 'Vulnerability triage', 'Scope discipline'], evidenceIds: ['EV-01','EV-02','EV-20','EV-21','EV-04','EV-17'], icon: 'radar' },
  { id: '03', title: 'Web application security testing', category: 'Offensive', kicker: 'DVWA · Mutillidae', problem: 'Intentionally vulnerable training apps require impact-aware input validation assessment.', objective: 'Observe LFI and SQLi behavior using repeatable test cases.', tools: ['DVWA', 'Mutillidae', 'SQLmap'], methods: ['LFI file-read validation', 'Baseline and Boolean/time-based response comparison', 'Request-based SQLmap test workflow'], outcome: 'Reproduced LFI, SQLi authentication bypass, Boolean and time-based blind SQLi, error disclosure and stored XSS in training apps; proof of concept only, one seeded account record returned.', skills: ['OWASP testing', 'Evidence comparison', 'Mitigation advice'], evidenceIds: ['EV-05','EV-06','EV-18','EV-19','EV-08','EV-25','EV-16'], icon: 'code' },
  { id: '04', title: 'Windows endpoint security assessment', category: 'Defensive', kicker: 'Accounts · Policies · Logs', problem: 'Legacy endpoints may have unsupported software and risky local settings.', objective: 'Inspect account permissions, password policy and security-relevant events.', tools: ['Windows 7', 'Event Viewer', 'Local Security Policy'], methods: ['Account / group / privilege inspection', 'Password policy review and SMB risk considerations', 'Local Event ID 4625 analysis'], outcome: 'Recorded legacy Windows exposure, a weak password policy and 23 local failed-logon (4625) events.', skills: ['Endpoint review', 'Security baselines', 'Log interpretation'], evidenceIds: ['EV-09','EV-12'], icon: 'laptop' },
  { id: '05', title: 'Digital forensic investigation', category: 'Forensics', kicker: 'Memory · Integrity', problem: 'Digital artifacts must be examined without losing provenance or evidence integrity.', objective: 'Practice memory-analysis workflow and digest-based verification.', tools: ['Volatility', 'Wireshark', 'SHA-256 utilities'], methods: ['Worked with Practice_1.vmem', 'Reviewed packet/protocol observations', 'Compared SHA-256 digests for evidence verification'], outcome: 'Documented the analysis workflow and checksum integrity validation, without inventing memory artifacts.', skills: ['Memory forensics', 'Integrity checks', 'Documentation'], evidenceIds: ['EV-10','EV-11','EV-14'], icon: 'fingerprint' },
  { id: '06', title: 'SIEM monitoring & detection', category: 'Defensive', kicker: 'Wazuh · Event 4625', problem: 'Endpoint events need reliable collection before centralized detection claims can be made.', objective: 'Configure an agent, examine local log artifacts and troubleshoot ingestion.', tools: ['Wazuh', 'Windows Event Viewer', 'Avast'], methods: ['Wazuh agent setup and rule configuration', 'Event ID 4625 local examination', 'EICAR test detection / Avast quarantine'], outcome: 'Observed local Windows events and EICAR quarantine; end-to-end Wazuh alert ingestion was not confirmed.', skills: ['Event investigation', 'Agent troubleshooting', 'Detection validation'], evidenceIds: ['EV-12','EV-13','EV-22'], icon: 'shield' },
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
    evidenceIds: ['EV-23','EV-24'],
    icon: 'mail'
  }


];
