import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { operationalCopy, pricingCopy, routes, seo, withPlaceholder } from '@/config/siteConfig';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { ButtonLink } from '@/components/ui/Button';
import { TiltCard } from '@/components/ui/Card3D';
import { copyText } from '@/components/ui/CopyButton';
import { Reveal } from '@/components/ui/Reveal';
import { useToast } from '@/components/ui/Toast';
import { cn } from '@/lib/cn';

interface AgreementClause {
  id: string;
  title: string;
  items: {
    code?: string;
    text: string;
    bullets?: string[];
  }[];
}

const masterAgreementClauses: AgreementClause[] = [
  {
    id: 'clause-1',
    title: '1. Definitions',
    items: [
      {
        code: '1.1',
        text: 'IP Address / IP Numbers: Any IPv4 or IPv6 Internet Protocol address or range of addresses, including any subnet or address block, made available by the Company to the Customer.',
      },
      {
        code: '1.2',
        text: 'IP Block / Subnet: A contiguous range of IP addresses identified by its applicable network prefix, including, without limitation, /24, /23, /22, /21 and other subnet sizes.',
      },
      {
        code: '1.3',
        text: 'Upstream Provider: Any third-party IP address owner, holder, lessor, IP address marketplace, broker, network operator, Local Internet Registry (LIR), hosting provider or other entity from whom the Company directly or indirectly procures, leases, obtains or derives the right to use, manage, route, announce, assign or otherwise make IP addresses available to Customers.',
      },
      {
        code: '1.4',
        text: 'Upstream Provider Terms: All terms and conditions, agreements, acceptable use policies, abuse policies, technical requirements, operational guidelines, registry policies and other requirements imposed by an Upstream Provider or any relevant network operator or Regional Internet Registry (RIR), to the extent applicable to the IP addresses or services supplied to the Customer.',
      },
      {
        code: '1.5',
        text: 'RIR: A Regional Internet Registry responsible for the allocation and administration of Internet number resources, including APNIC, RIPE NCC, ARIN, AFRINIC and LACNIC, or their respective successors.',
      },
      {
        code: '1.6',
        text: 'Services: The leasing or provision of IP addresses and any associated technical, administrative or network-related services provided by the Company.',
      },
      {
        code: '1.7',
        text: 'Lease Order: The electronic or written order placed by the Customer, identifying the relevant IP address or block, quantity, lease duration, commercial terms and other applicable service parameters.',
      },
      {
        code: '1.8',
        text: 'Acceptable Use Policy (AUP): The policy governing permitted and prohibited activities in connection with the use of IP addresses, as published by the Company and amended from time to time (Schedule I).',
      },
      {
        code: '1.9',
        text: 'Abuse: Any actual or suspected unlawful, unauthorised, malicious, fraudulent, prohibited or otherwise unacceptable activity involving the IP addresses, including activities that may compromise network security, IP reputation, routing integrity or the interests of the Company, its Upstream Providers or third parties.',
      },
      {
        code: '1.10',
        text: 'Customer End User: Any employee, contractor, customer, affiliate, associate, subscriber or other person or entity who directly or indirectly uses or benefits from the IP addresses through or under the Customer.',
      },
      {
        code: '1.11',
        text: 'Lease Period: The period during which the Customer is authorised to use the IP addresses, as specified in the relevant Lease Order.',
      },
      {
        code: '1.12',
        text: 'Policies: Collectively, this Agreement, the AUP, the Upstream Provider Terms, applicable RIR policies, technical requirements and other policies expressly incorporated into this Agreement.',
      },
      {
        code: '1.13',
        text: 'Platform / QuantBridge: The Company’s online platform known as "QuantBridge", including its website, web store, customer dashboard, APIs and related services, through which the Services are offered and administered.',
      },
      {
        code: '1.14',
        text: 'Broker: Any stockbroker, trading member or other financial intermediary whose systems or services the Customer connects to through the leased IP addresses, as designated by the Customer on the Platform or in the relevant Lease Order.',
      },
      {
        code: '1.15',
        text: 'Access Credentials: The usernames, passwords, ports and other authentication parameters issued by the Company for use of the leased IP addresses, including Broker-specific credentials displayed on the Platform dashboard.',
      },
      {
        code: '1.16',
        text: 'Grace Period: The period following expiry of a Lease Period, as published on the Platform from time to time (currently three (3) days), during which the Customer may renew the lease and retain the same IP addresses.',
      },
      {
        code: '1.17',
        text: 'Wallet / Credits: Any promotional, referral or stored balances made available on the Platform, as described in Clause 22.',
      },
    ],
  },
  {
    id: 'clause-2',
    title: '2. Nature and Scope of the Lease',
    items: [
      {
        code: '2.1',
        text: 'The Company grants the Customer a limited, non-exclusive, revocable, non-transferable and time-bound right to use the IP addresses specified in the relevant Lease Order, subject to this Agreement.',
      },
      {
        code: '2.2',
        text: 'The IP addresses are made available to the Company through arrangements with one or more Upstream Providers. The Company may itself be a lessee, intermediary, authorised reseller, sub-lessor or other permitted downstream provider, depending on the applicable upstream arrangement.',
      },
      {
        code: '2.3',
        text: 'Nothing in this Agreement shall be construed as a sale, transfer or assignment of ownership of the IP addresses to the Customer.',
      },
      {
        code: '2.4',
        text: 'The Customer acquires no proprietary, ownership, perpetual, exclusive or transferable rights in the IP addresses.',
      },
      {
        code: '2.5',
        text: 'The Customer’s rights are limited strictly to the Lease Period and the scope of use permitted under this Agreement.',
      },
      {
        code: '2.6',
        text: 'The Company does not guarantee that the Customer will retain the same IP addresses indefinitely or that any IP address will remain available beyond the relevant Lease Period.',
      },
      {
        code: '2.7',
        text: 'The Company may procure IP addresses from different Upstream Providers and may change, replace or supplement such providers from time to time, subject to the continuity and other provisions of this Agreement.',
      },
      {
        code: '2.8',
        text: 'The Company may offer IPv4 and IPv6 addresses in different subnet sizes and configurations. The Customer’s rights shall be limited to the specific address range and configuration identified in the relevant Lease Order.',
      },
    ],
  },
  {
    id: 'clause-3',
    title: '3. Upstream Provider Terms and Back-to-Back Obligations',
    items: [
      {
        code: '3.1',
        text: 'The Customer expressly acknowledges that the Company’s ability to provide the Services is dependent on its contractual and operational arrangements with one or more Upstream Providers.',
      },
      {
        code: '3.2',
        text: 'The Customer agrees to comply with all applicable Upstream Provider Terms, including their acceptable use policies, abuse management policies, security requirements, routing requirements, RIR policies and other technical or operational conditions.',
      },
      {
        code: '3.3',
        text: 'The applicable Upstream Provider Terms shall be incorporated into and form an integral part of this Agreement by reference, to the extent relevant to the IP addresses or Services provided to the Customer.',
      },
      {
        code: '3.4',
        text: 'The Company makes available Schedule II (Upstream Provider Requirements) setting out the relevant obligations applicable to the Customer.',
      },
      {
        code: '3.5',
        text: 'The Customer acknowledges that:',
        bullets: [
          '(a) the Company may change its Upstream Providers from time to time;',
          '(b) different IP address blocks may be procured from different Upstream Providers;',
          '(c) different providers may prescribe different conditions for the use of IP addresses; and',
          '(d) the applicable conditions may vary depending on the IP block, RIR, jurisdiction, routing arrangement or service configuration.',
        ],
      },
      {
        code: '3.6–3.9',
        text: 'The Customer agrees to comply with additional or amended requirements following any Upstream Provider change. Where an amendment materially affects Customer rights, the Company shall notify the Customer where reasonably practicable. Where an amendment materially and adversely affects permitted use, the Customer may request termination of the affected Lease Order subject to any minimum commitment, outstanding liabilities, and immediate mandatory security or upstream compliance measures.',
      },
      {
        code: '3.10–3.12',
        text: 'Where an upstream condition is inconsistent with this Agreement, the more stringent applicable requirement shall prevail in relation to use of the relevant IP addresses. Nothing requires the Company to disclose commercially confidential pricing or agreements of Upstream Providers, and the Customer shall not challenge, circumvent or knowingly cause the Company to breach Upstream Provider Terms.',
      },
    ],
  },
  {
    id: 'clause-4',
    title: '4. Customer Representations and Warranties',
    items: [
      {
        code: '4.1–4.9',
        text: 'The Customer represents, warrants and undertakes that: all registration and order information is accurate, complete and current; the Customer has legal capacity (and requisite authority if acting for a corporate entity); the IP addresses will be used solely for legitimate, lawful and authorised purposes; the Customer will comply with all laws, RIR policies, network requirements and third-party rights; the Customer will avoid conduct exposing the Company or Upstream Providers to legal, regulatory, operational or reputational risk; the Customer will maintain adequate security controls and promptly notify the Company of any suspected security incident or abuse complaint.',
      },
      {
        code: '4.10',
        text: 'The Customer shall provide such know-your-customer (KYC), tax, sanctions-screening and verification information as the Company may reasonably require, including PAN and GST particulars where applicable, and shall keep such information current.',
      },
    ],
  },
  {
    id: 'clause-5',
    title: '5. Acceptable Use and Prohibited Activities',
    items: [
      {
        code: '5.1',
        text: 'The Customer shall use the IP addresses only for lawful purposes and in compliance with the AUP attached to this Agreement as Schedule I.',
      },
      {
        code: '5.2',
        text: 'Without limiting the AUP, the Customer shall not use, or permit the use of, the IP addresses for:',
        bullets: [
          '(a) Spam, unsolicited bulk email, deceptive mass communications or unauthorised marketing campaigns.',
          '(b) Phishing, identity theft, impersonation, online fraud or financial scams.',
          '(c) Malware distribution, ransomware, botnets, viruses, spyware, malicious scripts or other harmful code.',
          '(d) Distributed denial-of-service (DDoS) attacks, traffic flooding, deliberate service disruption or other network interference.',
          '(e) Unauthorised port scanning, vulnerability exploitation, intrusion attempts, packet spoofing or unauthorised network monitoring.',
          '(f) Unauthorised access to computer systems, networks, accounts or data.',
          '(g) Hosting, distributing or transmitting unlawful, infringing or prohibited content.',
          '(h) Activities involving illegal gambling, prohibited financial schemes, sanctions evasion or other unlawful commercial activity.',
          '(i) Circumventing IP-based security controls, access restrictions, rate limits or authentication systems for unlawful or unauthorised purposes.',
          '(j) IP address hijacking, unauthorised BGP announcements, route manipulation or any other unauthorised routing activity.',
          '(k) Activities that result in, or are reasonably likely to result in, the listing of the IP addresses on major spam, malware, threat intelligence or other reputation blocklists.',
          '(l) Any activity prohibited by the applicable Upstream Provider Terms or relevant RIR policies.',
          '(m) Accessing, or attempting to access, any broker or third-party service not designated for the relevant IP addresses on the Customer’s account.',
        ],
      },
      {
        code: '5.3–5.5',
        text: 'The Customer shall not use IP addresses for purposes requiring prior approval without obtaining it, and the Company may issue additional technical restrictions where reasonably necessary to protect network infrastructure or Upstream Provider relationships.',
      },
    ],
  },
  {
    id: 'clause-6',
    title: '6. Customer End Users and Onward Use',
    items: [
      {
        code: '6.1–6.3',
        text: 'The Customer remains fully responsible for all activities carried out through the leased IP addresses by itself or any Customer End User, and shall enforce suitable contractual, technical and administrative safeguards.',
      },
      {
        code: '6.4–6.7',
        text: 'The Customer shall not assign, transfer, resell, sub-lease, sublicense or otherwise make the IP addresses available to any third party independently of the permitted use specified in the Lease Order without the Company’s prior written approval. Where onward use is expressly permitted, the Customer remains primarily and fully liable and must impose equivalent restrictions.',
      },
    ],
  },
  {
    id: 'clause-7',
    title: '7. IP Address Reputation, Blacklisting and Abuse',
    items: [
      {
        code: '7.1–7.5',
        text: 'The Customer shall take reasonable precautions to preserve IP reputation and shall immediately notify the Company if any leased IP address is listed on a blocklist, subject to an abuse complaint or security incident, involved in suspicious activity, or subject to a routing dispute. The Company may monitor IP status and receive notifications from Upstream Providers, RIRs, network operators, blocklist operators and law enforcement.',
      },
      {
        code: '7.6–7.7',
        text: 'The Customer shall cooperate fully and promptly in investigating and resolving any abuse incident, providing explanations, logs and remediation details as requested, and shall acknowledge and respond to abuse-related communications from the Company within twenty-four (24) hours, or any shorter period notified where required by an Upstream Provider or competent authority.',
      },
      {
        code: '7.8–7.10',
        text: 'Where an abuse incident is attributable to the Customer or a Customer End User, the Customer shall bear reasonable investigation, remediation, delisting and restoration costs. Delisting from third-party reputation databases cannot be guaranteed, and the Company is not liable for business loss or interruption arising from blacklisting except to the extent caused by wilful misconduct or non-excludable statutory liability.',
      },
    ],
  },
  {
    id: 'clause-8',
    title: '8. Monitoring, Investigation and Information Requirements',
    items: [
      {
        code: '8.1–8.4',
        text: 'The Company reserves the right to undertake reasonable monitoring of IP usage, routing information, reputation status and technical parameters for security, abuse prevention and compliance (without obligation to inspect every packet). The Company may request information on the Customer’s identity and beneficial owners, intended IP use, infrastructure, End Users, usage logs/timestamps and incident remediation steps.',
      },
      {
        code: '8.5–8.6',
        text: 'The Company may disclose Customer information and relevant technical records to an Upstream Provider, network operator, RIR, law enforcement agency, governmental authority or other competent third party where reasonably necessary to investigate abuse, comply with applicable law, enforce this Agreement or protect the network, limited to what is reasonably necessary.',
      },
    ],
  },
  {
    id: 'clause-9',
    title: '9. Technical Requirements and Routing',
    items: [
      {
        code: '9.1–9.5',
        text: 'The Customer shall comply with all technical instructions regarding configuration, announcement and use, and shall not independently modify, manipulate or interfere with routing information, BGP announcements, Route Origin Authorisations (ROAs), reverse DNS records, WHOIS/RDAP information or registry configurations without prior written authorisation.',
      },
      {
        code: '9.6–9.8',
        text: 'The Customer shall ensure its configuration does not cause route leaks, prefix hijacking or routing instability. The Company does not guarantee any particular routing propagation time, latency, geolocation accuracy or uninterrupted availability, and the Customer shall promptly implement reasonable technical changes required by the Company or Upstream Providers.',
      },
    ],
  },
  {
    id: 'clause-10',
    title: '10. Platform Use, Broker Connectivity and Trading Disclaimer',
    items: [
      {
        code: '10.1–10.3',
        text: 'The IP addresses are provisioned to provide connectivity between the Customer’s trading or other authorised systems and the Broker(s) designated on the Platform. The Company may apply technical controls restricting outbound connections strictly to designated Broker systems and domains (connections elsewhere may be refused automatically). All Access Credentials are strictly confidential and all activity under them is the Customer’s responsibility.',
      },
      {
        code: '10.4',
        text: 'Use, or attempted use, of a leased IP address with any broker or service other than the designated Broker(s) constitutes a material breach and may be detected via automated and periodic checks, resulting in suspension or blocking without refund.',
      },
      {
        code: '10.5',
        text: 'Broker changes and additions are carried out through the Platform subject to displayed charges and limits (currently one broker switch per IP address per day). Upon a broker change, Access Credentials for the replaced Broker cease to operate. Brokers added to an IP address share that IP’s validity period and are included in its next renewal by default.',
      },
      {
        code: '10.6',
        text: 'The Customer is solely responsible for verifying before placing a Lease Order that each designated Broker supports and accepts the relevant IP addresses, including address family (IPv4 or IPv6) and Broker-side whitelisting rules. Fees are non-refundable if a selected Broker does not support, accept, or continue accepting the IP addresses (including IPv6).',
      },
      {
        code: '10.7',
        text: 'The Customer shall comply with each designated Broker’s API terms and all applicable securities laws, including SEBI circulars and stock exchange byelaws.',
      },
      {
        code: '10.8–10.9',
        text: 'The Company provides network and IP address infrastructure only. K&I Wealth Tech Private Limited is NOT a stockbroker, sub-broker, authorised person, investment adviser, research analyst, portfolio manager or SEBI-registered intermediary, nor a member of any stock exchange. It does not handle, route, execute or settle orders or funds, cannot read encrypted traffic contents, and has zero liability for trading losses, missed/delayed/rejected orders, Broker/exchange downtime, API changes, or regulatory penalties.',
      },
    ],
  },
  {
    id: 'clause-11',
    title: '11. Lease Orders, Commencement, Allotment and Renewal',
    items: [
      {
        code: '11.1–11.4',
        text: 'Following confirmation of payment, IP addresses are ordinarily allotted immediately; where delayed, the Company shall complete allotment within forty-eight (48) hours of payment confirmation (failing which Clause 15.3 applies). Orders may be rejected or cancelled if requested IPs are unavailable or restricted upstream.',
      },
      {
        code: '11.5–11.6',
        text: 'The Company does NOT operate auto-renewal or automatic charging. Renewal occurs only when the Customer initiates and completes payment. Any renewal reminders are a courtesy only.',
      },
      {
        code: '11.7',
        text: 'Where the Customer renews during the three (3) day Grace Period, the Customer retains the same IP addresses, but the renewed Lease Period commences on the date of payment (and not on the previous expiry date). Access Credentials remain disabled between expiry and renewal.',
      },
      {
        code: '11.8–11.12',
        text: 'If the Customer does not renew within the Grace Period, the IP addresses are released, may be quarantined, and may thereafter be allotted to other customers. Brokers not retained at renewal cease to operate at the end of the term. Prices may be revised prospectively, and no renewal confers ownership.',
      },
    ],
  },
  {
    id: 'clause-12',
    title: '12. Fees, Payments and Taxes',
    items: [
      {
        code: '12.1–12.7',
        text: 'All stated prices are exclusive of applicable GST and statutory taxes added at checkout. Non-payment, chargeback or payment reversal permits immediate suspension. The Company may set off overdue amounts against refunds or credits as permitted by law.',
      },
      {
        code: '12.8',
        text: 'Where required under applicable law, the Customer shall furnish its PAN before making payment against any single invoice exceeding ₹2,00,000 (including GST), together with prescribed tax particulars.',
      },
      {
        code: '12.9',
        text: 'The Company may levy or pass through reasonable charges arising from chargebacks, reversals and upstream abuse-management fees attributable to the Customer, plus lawful interest on overdue amounts.',
      },
    ],
  },
  {
    id: 'clause-13',
    title: '13. Suspension of Services',
    items: [
      {
        code: '13.1',
        text: 'The Company may suspend, restrict, withdraw or disable access to any IP address or block, temporarily or permanently, if: (a) breach of Agreement/AUP; (b) suspected unlawful activity, fraud or unauthorised use; (c) blacklisting or serious abuse complaints; (d) Upstream Provider, RIR, operator or authority direction; (e) material legal, security or reputational risk; (f) failure to cooperate in investigations; (g) payment default; (h) attempted unauthorised transfer, sub-leasing or routing announcement; or (i) use/attempted use with an undesignated broker or service.',
      },
      {
        code: '13.2–13.7',
        text: 'Immediate suspension without prior notice applies where delay risks material harm or upstream breach. Restoration requires adequate remediation and Upstream Provider permission. Suspension does not relieve accrued payment obligations, and no refund is payable for suspensions attributable to Customer breach or default.',
      },
    ],
  },
  {
    id: 'clause-14',
    title: '14. Termination and Withdrawal of IP Addresses',
    items: [
      {
        code: '14.1–14.3',
        text: 'The Company may terminate immediately for material breach, unlawful activity, serious abuse/blacklisting, repeated AUP breaches (including non-designated broker use), Upstream/RIR/authority direction, upstream withdrawal, insolvency, or unacceptable risk. Either party may terminate per applicable notice/commercial conditions.',
      },
      {
        code: '14.4–14.9',
        text: 'Upon termination or expiry, all usage rights cease immediately; the Customer must stop all traffic and BGP announcements and remove/deregister the IP addresses from its servers and each designated Broker’s API/whitelisting settings (and confirm removal if requested). An IP left registered with a Broker after termination may be re-allotted to another customer, and the Customer bears all resulting risks. Continued use after termination may be treated as IP hijacking and billed per day for recovery/upstream penalties.',
      },
      {
        code: '14.10–14.11',
        text: 'The Company may retain released IP addresses for a reasonable quarantine or remediation period before re-allotment. Customer-initiated account closure is processed through customer support after settling active leases, dues and Wallet balances.',
      },
    ],
  },
  {
    id: 'clause-15',
    title: '15. Refunds and Service Credits',
    items: [
      {
        code: '15.1–15.2',
        text: 'Except as expressly stated or required by law, fees paid for the Lease Period are non-refundable once the IP addresses have been allotted — including where no longer needed, unusable with a designated Broker (including IPv6 compatibility under Clause 10.6), or terminated early without cause.',
      },
      {
        code: '15.3',
        text: 'Where the Company is unable to provision ordered IP addresses within 48 hours of payment confirmation (Clause 11.3) due to causes within its reasonable control, it may offer replacement IP addresses, service credits or a refund of the affected unutilised portion.',
      },
      {
        code: '15.4–15.7',
        text: 'No refund applies for suspension/termination due to Customer breach or default. Where an Upstream Provider withdraws IP addresses, the Company may provide comparable replacements or refund the prepaid unutilised Lease Period (net of amounts due from the Customer).',
      },
    ],
  },
  {
    id: 'clause-16',
    title: '16. Disclaimer of Warranties',
    items: [
      {
        code: '16.1–16.4',
        text: 'Services are subject to Upstream Provider and network availability. The Company does not warrant uninterrupted/error-free availability, specific latency or routing path, universal third-party acceptance, geolocation classification, absence of prior reputation history, compatibility with every broker/firewall, or permanent IP retention.',
      },
      {
        code: '16.5–16.6',
        text: 'IP addresses are provided on an "as is" and "as available" basis as at allotment. The Company endeavours not to allot IPs actively listed on major blocklists, without warranting historical reputation. Any claim regarding IP condition as at allotment must be raised within seven (7) days of allotment (failing which the IPs are deemed accepted); sole remedy is replacement or Clause 15.3 relief. Statutory non-excludable rights remain unaffected.',
      },
    ],
  },
  {
    id: 'clause-17',
    title: '17. Indemnification',
    items: [
      {
        code: '17.1–17.5',
        text: 'The Customer shall indemnify, defend and hold harmless the Company, its directors, officers, affiliates and Upstream Providers against all claims, damages, penalties, legal fees, abuse-handling costs and upstream charges arising from: use/misuse by Customer or End Users; breach of Agreement/AUP/Upstream Terms; unlawful/fraudulent activity; spam/malware/DDoS/blacklisting; failure to deregister terminated IPs from Broker settings; or violation of securities laws, Broker terms or exchange requirements. This survives termination.',
      },
    ],
  },
  {
    id: 'clause-18',
    title: '18. Limitation of Liability',
    items: [
      {
        code: '18.1',
        text: 'To the maximum extent permitted by law, the Company is not liable for loss of profits/revenue/opportunities, loss of data/goodwill, indirect or consequential damages, upstream/ISP disruptions, compliant suspension/termination, third-party blacklisting/geolocation errors, failure to stop using terminated IPs, or any trading losses, missed/delayed/rejected orders, or Broker/exchange/regulator penalties.',
      },
      {
        code: '18.2–18.4',
        text: 'Subject to Clause 18.4, the Company’s aggregate liability arising out of or in connection with a particular Lease Order shall not exceed the fees actually paid by the Customer under that Lease Order during the three (3) months immediately preceding the event giving rise to the claim. Nothing excludes liability for fraud, wilful misconduct, or other non-excludable statutory obligations.',
      },
    ],
  },
  {
    id: 'clause-19',
    title: '19. Force Majeure',
    items: [
      {
        code: '19.1–19.3',
        text: 'Neither party is liable for delay or failure caused by events beyond reasonable control, including natural disasters, war/emergencies, regulatory/sanctions orders, upstream network/telecom failures, widespread cyberattacks, power/connectivity failure, mandatory RIR changes, or Broker/exchange system or API outages.',
      },
    ],
  },
  {
    id: 'clause-20',
    title: '20. Data Protection and Confidentiality',
    items: [
      {
        code: '20.1–20.5',
        text: 'The Company collects and retains Customer data for account management, KYC/verification, billing, provisioning, abuse prevention and legal compliance in line with its Privacy Policy and applicable data protection law, and may share necessary records with Upstream Providers, operators, payment processors and authorities. Customers must keep Access Credentials strictly confidential.',
      },
      {
        code: '20.6',
        text: 'The Company logs connections made through leased IP addresses (including timestamps, source, and destination Broker service) for billing, security, abuse prevention and reconciliation. The Company does not access the contents of the Customer’s encrypted traffic. Dashboard actions such as revealing or copying Access Credentials may also be logged.',
      },
    ],
  },
  {
    id: 'clause-21',
    title: '21. Audit and Verification Rights',
    items: [
      {
        code: '21.1–21.4',
        text: 'The Company may request documentation to verify Customer identity, intended use, technical setup and compliance (including KYC/sanctions checks), or investigate suspected violations. Failure to provide requested information within the specified timeframe may lead to suspension or termination.',
      },
    ],
  },
  {
    id: 'clause-22',
    title: '22. Referral Program, Wallet and Credits',
    items: [
      {
        code: '22.1–22.7',
        text: 'If and when offered and active on the Platform, any referral program or Wallet is governed by published rules: referral attribution happens only at sign-up of a new customer (codes cannot be added retroactively, edited or regenerated); credits accrue only after the referee order is active and paid for and reverse upon refunds/chargebacks; self-referral or circumvention forfeits credits and risks suspension. Promotional credits are non-withdrawable; permissible withdrawals follow RBI/verification rules; Wallet balances are not deposits or e-money and bear no interest.',
      },
    ],
  },
  {
    id: 'clause-23',
    title: '23. Amendment of Terms',
    items: [
      {
        code: '23.1–23.6',
        text: 'The Company may amend this Agreement, the AUP and related Policies prospectively upon publishing updated version numbers and effective dates (and notifying existing Customers where practicable). Continued use constitutes acceptance, and upon amendment Customers may be required to re-accept the updated version at next login (recording version and timestamp). Customers who disagree may discontinue affected Services.',
      },
    ],
  },
  {
    id: 'clause-24',
    title: '24. Notices and Communications',
    items: [
      {
        code: '24.1–24.4',
        text: 'Notices may be sent via registered email, Customer dashboard, website, SMS or other electronic channels. Customers must keep contact details accurate and monitor communications for abuse complaints, technical notices and payment defaults.',
      },
    ],
  },
  {
    id: 'clause-25',
    title: '25. Dispute Resolution and Governing Law',
    items: [
      {
        code: '25.1–25.7',
        text: 'Governed by the laws of India. Parties shall endeavour amicable resolution within 30 days, failing which disputes may be referred to sole-arbitrator arbitration under the Arbitration and Conciliation Act, 1996 (seat and venue: Mumbai, Maharashtra, India; language: English). Subject to arbitration and mandatory statutory remedies, courts at Mumbai have exclusive jurisdiction.',
      },
    ],
  },
  {
    id: 'clause-26',
    title: '26. General Provisions & Priority of Documents',
    items: [
      {
        code: '26.1–26.7',
        text: 'This Agreement (with Lease Orders, AUP and Schedule II) forms the entire agreement; invalid provisions are severable; non-enforcement is not waiver; Customers may not assign without consent; relationship is independent; payment/indemnity/liability/post-termination clauses survive; and electronic clickwrap acceptance is legally binding.',
      },
      {
        code: '26.8–26.9',
        text: 'Priority of Documents in inconsistency: (a) mandatory law and regulatory/RIR rules; (b) applicable Upstream Provider Terms (relevant to affected IPs); (c) applicable Lease Order; (d) this Master Agreement; (e) the AUP and supplementary policies (except stricter usage restrictions).',
      },
    ],
  },
];

const scheduleOneProhibited = [
  '1. Sending spam, unsolicited bulk email or deceptive communications.',
  '2. Phishing, impersonation, identity theft and fraudulent transactions.',
  '3. Hosting or distributing malware, ransomware, viruses or malicious software.',
  '4. Operating botnets or participating in coordinated cyberattacks.',
  '5. Conducting unauthorised penetration testing, port scanning or network intrusion.',
  '6. Undertaking DDoS attacks, traffic flooding or deliberate network disruption.',
  '7. Unauthorised interception, monitoring or collection of third-party data.',
  '8. Forging packet headers, source IP information or routing announcements.',
  '9. IP address hijacking or unauthorised BGP announcements.',
  '10. Hosting unlawful or infringing material.',
  '11. Circumventing third-party access controls or security restrictions through deceptive or unlawful means.',
  '12. Violating applicable sanctions, export controls or other mandatory restrictions.',
  '13. Any activity expressly prohibited by an applicable Upstream Provider or RIR.',
  '14. Using the IP addresses to access, or attempt to access, any broker or service not designated for those IP addresses on the Customer’s account.',
  '15. Any use in breach of a designated Broker’s terms (including API terms) or applicable securities laws and regulations.',
];

interface LegalSectionMeta {
  id: string;
  label: string;
  keywords?: string;
}

const LEGAL_DOCS = [
  { label: 'Master Agreement', to: routes.terms, tag: 'Clauses 1–26' },
  { label: 'Privacy Policy', to: routes.privacy, tag: 'Clause 20' },
  { label: 'Refund Policy', to: routes.refunds, tag: 'Clauses 15–16' },
  { label: 'Acceptable Use', to: routes.acceptableUse, tag: 'Schedule I' },
  { label: 'Grace & Suspension', to: routes.graceSuspension, tag: 'Clauses 11 & 13' },
] as const;

const LegalActiveContext = createContext<string>('');

function SectionLinkButton({ sectionId }: { sectionId: string }) {
  const [copied, setCopied] = useState(false);
  const { notify } = useToast();

  const handleCopy = async () => {
    const url = `${window.location.origin}${window.location.pathname}#${sectionId}`;
    const ok = await copyText(url);
    if (!ok) return;
    setCopied(true);
    notify('Section link copied.', 'success');
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <button
      type="button"
      onClick={() => void handleCopy()}
      aria-label={`Copy link to ${sectionId}`}
      className={cn(
        'shrink-0 rounded-md border px-2 py-1 font-mono text-[11px] font-medium transition-all duration-150',
        copied
          ? 'border-emerald-500/60 bg-emerald-50 text-emerald-800 dark:border-emerald-400/60 dark:bg-emerald-500/20 dark:text-emerald-200'
          : 'border-slate-200/90 bg-slate-50/80 text-slate-500 opacity-90 hover:border-emerald-500/50 hover:bg-emerald-50/50 hover:text-emerald-800 group-hover:opacity-100 dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-400 dark:hover:border-emerald-400/50 dark:hover:text-emerald-200',
      )}
    >
      {copied ? 'Copied ✓' : '# Link'}
    </button>
  );
}

function LegalCard({
  id,
  activeId,
  children,
}: {
  id: string;
  activeId?: string;
  children: ReactNode;
}) {
  const observedActiveId = useContext(LegalActiveContext);
  const isActive = (activeId ? activeId === id : false) || observedActiveId === id;
  return (
    <article
      id={id}
      data-active={isActive || undefined}
      className={cn(
        'doc-sheet group relative scroll-mt-[88px] overflow-hidden p-6 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/75 hover:shadow-[0_0_0_1px_rgba(16,185,129,0.2),0_16px_34px_-14px_rgba(16,185,129,0.18)] dark:hover:border-emerald-400/70 dark:hover:shadow-[0_0_0_1px_rgba(52,211,153,0.28),0_18px_38px_-14px_rgba(16,185,129,0.24)]',
        isActive &&
          'border-emerald-500/80 bg-emerald-50/20 ring-1 ring-emerald-500/30 shadow-[0_0_0_1px_rgba(16,185,129,0.24),0_18px_36px_-16px_rgba(16,185,129,0.22)] dark:border-emerald-400/75 dark:bg-emerald-500/[0.06] dark:ring-emerald-400/35 dark:shadow-[0_0_0_1px_rgba(52,211,153,0.34),0_18px_40px_-14px_rgba(16,185,129,0.26)]',
      )}
    >
      {/* Top gradient highlight bar (sweeps on hover or holds when active) */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-400 transition-transform duration-250 ease-out',
          isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
        )}
      />
      {/* Subtle left border accent indicator */}
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-y-4 left-0 w-[3px] origin-center rounded-r-full bg-gradient-to-b from-emerald-500 to-teal-400 transition-all duration-200 ease-out',
          isActive ? 'scale-y-100 opacity-100' : 'scale-y-50 opacity-0 group-hover:scale-y-100 group-hover:opacity-80',
        )}
      />
      {children}
    </article>
  );
}

function PolicyShell({
  eyebrow,
  title,
  intro,
  sections,
  asideFacts,
  searchQuery,
  onSearchChange,
  activeSectionId,
  onSelectSection,
  children,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  sections: LegalSectionMeta[];
  asideFacts?: { label: string; value: string }[];
  searchQuery?: string;
  onSearchChange?: (next: string) => void;
  activeSectionId?: string;
  onSelectSection?: (id: string) => void;
  children: ReactNode;
}) {
  const { pathname, hash } = useLocation();
  const [observedId, setObservedId] = useState<string>(sections[0]?.id ?? '');
  const [scrollProgress, setScrollProgress] = useState(0);
  const tocListRef = useRef<HTMLUListElement | null>(null);

  const currentActiveId = activeSectionId || observedId;

  useEffect(() => {
    const cleanHash = hash.replace(/^#/, '');
    if (cleanHash && sections.some((s) => s.id === cleanHash)) {
      setObservedId(cleanHash);
    } else if (sections[0]) {
      setObservedId(sections[0].id);
    }
  }, [hash, pathname, sections]);

  useEffect(() => {
    const updateProgress = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(1, Math.max(0, window.scrollY / total)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [pathname]);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined' || sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setObservedId(visible.target.id);
        }
      },
      { rootMargin: '-18% 0px -65% 0px', threshold: 0 },
    );

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [sections]);

  useEffect(() => {
    if (!tocListRef.current || !currentActiveId) return;
    const activeBtn = tocListRef.current.querySelector<HTMLElement>(`[data-toc-id="${currentActiveId}"]`);
    if (activeBtn) {
      activeBtn.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [currentActiveId]);

  const jumpToSection = (id: string) => {
    const target = document.getElementById(id);
    setObservedId(id);
    onSelectSection?.(id);
    if (target) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      window.history.replaceState(null, '', `${pathname}#${id}`);
    }
  };

  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  const summaryRows = asideFacts ?? [
    { label: 'Legal entity', value: 'K&I Wealth Tech Pvt. Ltd.' },
    { label: 'Effective date', value: operationalCopy.lastUpdatedDate },
    { label: 'Version', value: '1.0' },
    { label: 'Governing law', value: 'India · Mumbai Jurisdiction' },
  ];

  const readPercent = Math.round(scrollProgress * 100);

  return (
    <>
      {/* Subtle compositor-only scroll progress indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 right-0 top-[58px] z-30 h-[2.5px] bg-transparent sm:top-[68px]"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-400 transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      <PageHeader
        eyebrow={eyebrow}
        title={title}
        intro={<p>{intro}</p>}
        aside={
          <TiltCard maxTilt={2.8} float tone="dark">
            <div className="surface-dark relative overflow-hidden rounded-2xl p-5 text-white sm:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400/75 to-transparent"
              />
              <p className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-emerald-400">
                Document summary
              </p>
              <dl className="mt-4 space-y-2.5 text-sm">
                {summaryRows.map((row, idx) => (
                  <div
                    key={row.label}
                    className={cn(
                      'flex items-center justify-between gap-3',
                      idx < summaryRows.length - 1 ? 'border-b border-white/10 pb-2.5' : 'pt-0.5',
                    )}
                  >
                    <dt className="text-slate-300">{row.label}</dt>
                    <dd className="text-right font-mono text-xs font-medium text-white">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </TiltCard>
        }
      />

      <section className="bg-fintech-indigo border-b border-slate-200/80 py-10 dark:border-white/10 sm:py-14">
        <div className="shell">
          {/* Mobile / tablet quick policy switcher */}
          <div className="mb-6 flex gap-2 overflow-x-auto pb-1 lg:hidden">
            {LEGAL_DOCS.map((doc) => (
              <NavLink
                key={doc.to}
                to={doc.to}
                className={({ isActive }) =>
                  cn(
                    'whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all duration-150',
                    isActive
                      ? 'border-emerald-600/65 bg-emerald-50 text-emerald-900 shadow-sm dark:border-emerald-400/60 dark:bg-emerald-500/20 dark:text-emerald-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-500/45 dark:border-white/15 dark:bg-[#171A2E] dark:text-slate-300',
                  )
                }
              >
                {doc.label}
              </NavLink>
            ))}
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[308px_minmax(0,1fr)] lg:gap-10">
            {/* Integrated Desktop Sticky Legal Sidebar */}
            <aside className="hidden lg:sticky lg:top-24 lg:block">
              <div className="doc-sheet relative overflow-hidden border-slate-200/95 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.12)] dark:border-white/15 dark:shadow-[0_18px_40px_-16px_rgba(0,0,0,0.68)]">
                {/* Top luminous border accent */}
                <div
                  aria-hidden="true"
                  className="h-[2.5px] w-full bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-400"
                />

                {/* Sidebar reading progress header */}
                <div className="border-b border-slate-200/80 bg-slate-50/70 px-4 py-3 dark:border-white/10 dark:bg-white/[0.025]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-[11px] font-semibold uppercase tracking-[0.09em] text-slate-600 dark:text-slate-300">
                      Legal navigation
                    </span>
                    <span className="rounded border border-emerald-500/35 bg-emerald-50 px-1.5 py-0.5 font-mono text-[10.5px] font-semibold text-emerald-800 num dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-300">
                      {readPercent}% read
                    </span>
                  </div>
                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-200/85 dark:bg-white/10">
                    <div
                      className="h-full origin-left bg-gradient-to-r from-emerald-500 to-teal-400 transition-transform duration-150 ease-out"
                      style={{ transform: `scaleX(${scrollProgress})` }}
                    />
                  </div>
                </div>

                <div className="p-4">
                  <p className="px-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.09em] text-slate-500 dark:text-slate-400">
                    Legal documents
                  </p>
                  <nav aria-label="Legal documents" className="mt-2 space-y-1">
                    {LEGAL_DOCS.map((doc) => (
                      <NavLink
                        key={doc.to}
                        to={doc.to}
                        className={({ isActive }) =>
                          cn(
                            'group relative flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-xs font-medium transition-all duration-150',
                            isActive
                              ? 'border-emerald-500/55 bg-emerald-50/90 font-semibold text-emerald-950 shadow-sm dark:border-emerald-400/50 dark:bg-emerald-500/15 dark:text-emerald-200'
                              : 'border-transparent text-slate-600 hover:translate-x-0.5 hover:border-slate-200/80 hover:bg-slate-50 hover:text-ink dark:text-slate-300 dark:hover:border-white/10 dark:hover:bg-white/[0.04] dark:hover:text-white',
                          )
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <span className="flex items-center gap-2 truncate">
                              <span
                                aria-hidden="true"
                                className={cn(
                                  'h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-150',
                                  isActive
                                    ? 'bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.75)]'
                                    : 'bg-slate-300 group-hover:bg-emerald-400 dark:bg-slate-600',
                                )}
                              />
                              <span className="truncate">{doc.label}</span>
                            </span>
                            <span className="shrink-0 font-mono text-[10px] opacity-75">{doc.tag}</span>
                          </>
                        )}
                      </NavLink>
                    ))}
                  </nav>

                  {onSearchChange ? (
                    <div className="mt-4 border-t border-slate-200/80 pt-3.5 dark:border-white/10">
                      <div className="flex items-center justify-between px-1">
                        <label
                          htmlFor="legal-clause-search"
                          className="font-display text-[11px] font-semibold uppercase tracking-[0.09em] text-slate-500 dark:text-slate-400"
                        >
                          Filter clauses
                        </label>
                        {searchQuery ? (
                          <button
                            type="button"
                            onClick={() => onSearchChange('')}
                            className="font-mono text-[10.5px] font-semibold text-emerald-700 hover:underline dark:text-emerald-300"
                          >
                            Reset
                          </button>
                        ) : null}
                      </div>
                      <div className="relative mt-2">
                        <input
                          id="legal-clause-search"
                          type="search"
                          value={searchQuery ?? ''}
                          onChange={(e) => onSearchChange(e.target.value)}
                          placeholder="Search e.g. grace, IPv6, PAN..."
                          className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 pr-7 text-xs text-ink transition-colors placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#111322] dark:text-slate-100 dark:placeholder:text-slate-500"
                        />
                        {searchQuery ? (
                          <button
                            type="button"
                            onClick={() => onSearchChange('')}
                            aria-label="Clear filter"
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-ink dark:hover:text-white"
                          >
                            ×
                          </button>
                        ) : null}
                      </div>
                    </div>
                  ) : null}

                  <div className="mt-4 border-t border-slate-200/80 pt-3.5 dark:border-white/10">
                    <div className="flex items-center justify-between px-1">
                      <p className="font-display text-[11px] font-semibold uppercase tracking-[0.09em] text-slate-500 dark:text-slate-400">
                        On this page
                      </p>
                      <span className="font-mono text-[10.5px] text-slate-400 num">{sections.length}</span>
                    </div>
                    <ul
                      ref={tocListRef}
                      className="mt-2 max-h-[36vh] space-y-1 overflow-y-auto border-l border-slate-200/90 pl-2.5 pr-1 dark:border-white/10"
                    >
                      {sections.map((sec) => {
                        const active = currentActiveId === sec.id;
                        return (
                          <li key={sec.id}>
                            <button
                              type="button"
                              data-toc-id={sec.id}
                              onClick={() => jumpToSection(sec.id)}
                              className={cn(
                                'group relative flex w-full items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-xs transition-all duration-150',
                                active
                                  ? 'border-emerald-500/50 bg-emerald-50/90 font-semibold text-emerald-950 shadow-sm dark:border-emerald-400/50 dark:bg-emerald-500/20 dark:text-emerald-200'
                                  : 'border-transparent text-slate-600 hover:translate-x-0.5 hover:border-slate-200/75 hover:bg-slate-50 hover:text-ink dark:text-slate-400 dark:hover:border-white/10 dark:hover:bg-white/[0.04] dark:hover:text-slate-200',
                              )}
                            >
                              <span
                                aria-hidden="true"
                                className={cn(
                                  'h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-150',
                                  active
                                    ? 'scale-125 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.75)]'
                                    : 'bg-slate-300 group-hover:bg-emerald-400 dark:bg-slate-600',
                                )}
                              />
                              <span className="truncate">{sec.label}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* Integrated quick footer actions */}
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-200/80 pt-3 dark:border-white/10">
                    <button
                      type="button"
                      onClick={scrollToTop}
                      className="rounded-md border border-slate-200/90 bg-slate-50/80 px-2.5 py-1 text-[11px] font-semibold text-slate-600 transition-colors hover:border-emerald-500/50 hover:text-ink dark:border-white/15 dark:bg-white/[0.04] dark:text-slate-300 dark:hover:border-emerald-400/50 dark:hover:text-white"
                    >
                      Top ↑
                    </button>
                    <Link
                      to={routes.getIp}
                      className="font-mono text-[11px] font-semibold text-emerald-700 transition-colors hover:text-emerald-800 dark:text-emerald-400 dark:hover:text-emerald-300"
                    >
                      Get static IP →
                    </Link>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Main Legal Content Column */}
            <LegalActiveContext.Provider value={currentActiveId}>
              <div className="min-w-0">
                <Reveal className="space-y-4">{children}</Reveal>
                <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-white/10">
                  <p className="small">
                    K&amp;I Wealth Tech Private Limited · {operationalCopy.supportEmail} ({operationalCopy.supportHoursWindow}) ·{' '}
                    {withPlaceholder.lastUpdated()}
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={scrollToTop}
                      className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-emerald-500/50 hover:text-ink dark:border-white/15 dark:bg-[#171A2E] dark:text-slate-200 dark:hover:border-emerald-400/50"
                    >
                      Back to top ↑
                    </button>
                    <ButtonLink to={routes.getIp} size="md">
                      Get your static IP
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </LegalActiveContext.Provider>
          </div>
        </div>
      </section>
    </>
  );
}

export function TermsPage() {
  useDocumentMeta({ title: seo.terms.title, description: seo.home.description });
  const [clauseQuery, setClauseQuery] = useState('');
  const [selectedJumpId, setSelectedJumpId] = useState<string>('');

  const sections = useMemo<LegalSectionMeta[]>(
    () => [
      ...masterAgreementClauses.map((c) => ({ id: c.id, label: c.title })),
      { id: 'schedule-1', label: 'Schedule I — Acceptable Use Policy' },
      { id: 'schedule-2', label: 'Schedule II — Upstream Provider Requirements' },
      { id: 'schedule-3', label: 'Schedule III — Record of Customer Acceptance' },
    ],
    [],
  );

  const normalizedQuery = clauseQuery.trim().toLowerCase();

  const visibleClauses = useMemo(() => {
    if (!normalizedQuery) return masterAgreementClauses;
    return masterAgreementClauses.filter(
      (clause) =>
        clause.title.toLowerCase().includes(normalizedQuery) ||
        clause.items.some(
          (item) =>
            (item.code?.toLowerCase().includes(normalizedQuery) ?? false) ||
            item.text.toLowerCase().includes(normalizedQuery) ||
            (item.bullets?.some((b) => b.toLowerCase().includes(normalizedQuery)) ?? false),
        ),
    );
  }, [normalizedQuery]);

  const showSchedule1 =
    !normalizedQuery ||
    'schedule i acceptable use policy'.includes(normalizedQuery) ||
    scheduleOneProhibited.some((s) => s.toLowerCase().includes(normalizedQuery));
  const showSchedule2 =
    !normalizedQuery ||
    'schedule ii upstream provider ipxo rir bgp roa rpki'.includes(normalizedQuery);
  const showSchedule3 =
    !normalizedQuery ||
    'schedule iii record of customer acceptance clickwrap electronic end of agreement clause 11.1'.includes(
      normalizedQuery,
    );

  const handleJump = (id: string) => {
    if (normalizedQuery) setClauseQuery('');
    setSelectedJumpId(id);
    window.requestAnimationFrame(() => {
      const el = document.getElementById(id);
      if (el) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        window.history.replaceState(null, '', `${routes.terms}#${id}`);
      }
    });
  };

  return (
    <PolicyShell
      eyebrow="Version: 1.0 · Effective Date: 1 December 2026 · Last Updated: 1 December 2026"
      title="K&I Wealth Tech Private Limited — QuantBridge — Master IP Address Leasing Agreement"
      intro="Terms and Conditions governing the lease and use of Static IP addresses offered by K&I Wealth Tech Private Limited through QuantBridge."
      sections={sections}
      searchQuery={clauseQuery}
      onSearchChange={setClauseQuery}
      activeSectionId={selectedJumpId}
      onSelectSection={setSelectedJumpId}
      asideFacts={[
        { label: 'Version', value: '1.0' },
        { label: 'Effective date', value: '1 December 2026' },
        { label: 'Clauses & schedules', value: '26 Clauses · 3 Schedules' },
        { label: 'Dispute seat & venue', value: 'Mumbai, India' },
      ]}
    >
      <div className="doc-sheet group relative overflow-hidden p-5 transition-all duration-200 hover:border-emerald-500/65 hover:shadow-[0_14px_30px_-14px_rgba(16,185,129,0.16)] dark:hover:border-emerald-400/55 sm:p-6">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left scale-x-100 bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-400"
        />
        <p className="body-sm text-slate-700 dark:text-slate-300">
          By registering for an account, placing an order, accepting these Terms, making payment or using any IP address provided by the Company, the Customer agrees to be legally bound by this Agreement. Where the Customer is an entity, the accepting individual represents and warrants authority to bind that entity.
        </p>
        <div className="mt-4 flex flex-wrap gap-3 text-xs font-medium">
          <Link to={routes.acceptableUse} className="link-underline">
            Schedule I: Acceptable Use Policy →
          </Link>
          <Link to={routes.graceSuspension} className="link-underline">
            Grace Period &amp; Suspension summary →
          </Link>
          <Link to={routes.refunds} className="link-underline">
            Refund Policy →
          </Link>
        </div>

        {/* Mobile/quick search input inside overview sheet */}
        <div className="mt-5 lg:hidden">
          <input
            type="search"
            value={clauseQuery}
            onChange={(e) => setClauseQuery(e.target.value)}
            placeholder="Filter clauses or keywords (e.g. grace, IPv6, PAN)..."
            className="w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-ink placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none dark:border-white/15 dark:bg-[#111322] dark:text-slate-100"
          />
        </div>

        <p className="eyebrow mt-5 text-slate-600 dark:text-slate-400">Jump to clause or schedule</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {masterAgreementClauses.map((clause) => (
            <button
              key={clause.id}
              type="button"
              onClick={() => handleJump(clause.id)}
              className={cn(
                'rounded-lg border px-2.5 py-1 text-xs font-medium transition-all duration-150 hover:-translate-y-px',
                selectedJumpId === clause.id
                  ? 'border-emerald-600/75 bg-emerald-50 text-emerald-950 shadow-sm dark:border-emerald-400/65 dark:bg-emerald-500/20 dark:text-emerald-200'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-emerald-500/60 hover:bg-emerald-50 hover:text-emerald-800 dark:border-slate-700 dark:bg-[#111322] dark:text-slate-300 dark:hover:border-emerald-400/55 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-200',
              )}
            >
              {clause.title}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleJump('schedule-1')}
            className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 transition-all duration-150 hover:-translate-y-px hover:border-emerald-500/60 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500/25"
          >
            Schedule I · AUP
          </button>
          <button
            type="button"
            onClick={() => handleJump('schedule-2')}
            className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 transition-all duration-150 hover:-translate-y-px hover:border-emerald-500/60 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500/25"
          >
            Schedule II · Upstream
          </button>
          <button
            type="button"
            onClick={() => handleJump('schedule-3')}
            className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800 transition-all duration-150 hover:-translate-y-px hover:border-emerald-500/60 hover:bg-emerald-100 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300 dark:hover:bg-emerald-500/25"
          >
            Schedule III · Acceptance
          </button>
        </div>
      </div>

      {normalizedQuery && visibleClauses.length === 0 && !showSchedule1 && !showSchedule2 && !showSchedule3 ? (
        <div className="doc-sheet flex flex-wrap items-center justify-between gap-3 p-6">
          <p className="body-sm">No clauses match &ldquo;{clauseQuery}&rdquo;.</p>
          <button
            type="button"
            onClick={() => setClauseQuery('')}
            className="text-xs font-semibold text-emerald-700 underline underline-offset-4 dark:text-emerald-400"
          >
            Show all 26 clauses
          </button>
        </div>
      ) : null}

      {visibleClauses.map((clause) => (
        <LegalCard key={clause.id} id={clause.id} activeId={selectedJumpId}>
          <div className="flex items-start justify-between gap-3">
            <h2 className="h4 text-ink dark:text-slate-100">{clause.title}</h2>
            <SectionLinkButton sectionId={clause.id} />
          </div>
          <div className="mt-3 space-y-3 body-sm text-slate-700 dark:text-slate-300">
            {clause.items.map((item, idx) => (
              <div key={`${clause.id}-${idx}`} className="space-y-1.5">
                <p>
                  {item.code ? (
                    <span className="mr-1.5 font-mono text-xs font-semibold text-ink dark:text-slate-100">{item.code}.</span>
                  ) : null}
                  {item.text}
                </p>
                {item.bullets ? (
                  <ul className="space-y-1 pl-4 text-slate-700 dark:text-slate-300">
                    {item.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            ))}
          </div>
        </LegalCard>
      ))}

      {/* Schedule I */}
      {showSchedule1 ? (
        <LegalCard id="schedule-1" activeId={selectedJumpId}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="h4 text-ink dark:text-slate-100">Schedule I — Acceptable Use Policy</h2>
              <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                This AUP forms an integral part of the Master IP Address Leasing Agreement.
              </p>
            </div>
            <SectionLinkButton sectionId="schedule-1" />
          </div>
          <div className="mt-4 space-y-4 body-sm text-slate-700 dark:text-slate-300">
            <div>
              <h3 className="font-display font-semibold text-ink dark:text-slate-100">A. General principles</h3>
              <p className="mt-1">A.1. All IP addresses must be used in a lawful, responsible and technically appropriate manner.</p>
              <p className="mt-1">A.2. The Customer shall ensure all activities undertaken through the IP addresses are authorised and compliant with applicable laws and network requirements.</p>
              <p className="mt-1">A.3. The Customer shall not use the IP addresses in a manner compromising internet or connected network security, stability, availability or reputation.</p>
            </div>
            <div>
              <h3 className="font-display font-semibold text-ink dark:text-slate-100">B. Prohibited activities (items 1–15)</h3>
              <ul className="mt-1.5 space-y-1">
                {scheduleOneProhibited.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display font-semibold text-ink dark:text-slate-100">C. Abuse complaints</h3>
              <p className="mt-1">C.1–C.4. The Customer must promptly investigate abuse complaints, furnish requested logs/information, immediately stop abusive/unauthorised activity, and cooperate in remediation.</p>
              <p className="mt-1">C.5. The Customer shall acknowledge abuse-related communications from the Company within twenty-four (24) hours, or any shorter period required by an Upstream Provider or competent authority.</p>
            </div>
            <div>
              <h3 className="font-display font-semibold text-ink dark:text-slate-100">D. Enforcement</h3>
              <p className="mt-1">D.1–D.3. Any AUP breach constitutes a breach of the Master Agreement. Depending on severity, the Company may warn, restrict ports/protocols, temporarily suspend, immediately terminate without advance cure period where urgent, report to Upstream Providers or authorities, recover reasonable costs, or suspend the account.</p>
            </div>
          </div>
        </LegalCard>
      ) : null}

      {/* Schedule II */}
      {showSchedule2 ? (
        <LegalCard id="schedule-2" activeId={selectedJumpId}>
          <div className="flex items-start justify-between gap-3">
            <h2 className="h4 text-ink dark:text-slate-100">Schedule II — Upstream Provider Requirements</h2>
            <SectionLinkButton sectionId="schedule-2" />
          </div>
          <div className="mt-3 space-y-3 body-sm text-slate-700 dark:text-slate-300">
            <p>
              <span className="mr-1.5 font-mono text-xs font-semibold text-ink dark:text-slate-100">1.</span>
              <strong>Incorporation of upstream requirements.</strong> IP addresses may be obtained from one or more Upstream Providers (as at the Effective Date, including bulk IP address leasing marketplaces/platforms such as IPXO and similar providers across varying subnet sizes including /24, /23, /22 and /21). The Company may add, replace or discontinue providers and block sizes at any time.
            </p>
            <div>
              <p>
                <span className="mr-1.5 font-mono text-xs font-semibold text-ink dark:text-slate-100">2.</span>
                <strong>Compliance obligations.</strong> The Customer shall comply with all applicable requirements concerning permitted/prohibited use, abuse reporting and remediation, spam/blocklist management, IP reputation, routing and BGP announcements, ROA and RPKI validation, reverse DNS and registry records, IP registration/reassignment, security/network integrity, suspension/termination/relinquishment, and applicable RIR policies.
              </p>
            </div>
            <p>
              <span className="mr-1.5 font-mono text-xs font-semibold text-ink dark:text-slate-100">3–5.</span>
              <strong>Provider changes, block restrictions &amp; continuing compliance.</strong> The Company may replace Upstream Providers or subnet sizes without separate agreement provided applicable requirements are notified or made accessible. Block-specific restrictions may be stated in the Lease Order, and obligations continue until all IP addresses are relinquished and post-termination duties are fulfilled.
            </p>
          </div>
        </LegalCard>
      ) : null}

      {/* Schedule III */}
      {showSchedule3 ? (
        <LegalCard id="schedule-3" activeId={selectedJumpId}>
          <div className="flex items-start justify-between gap-3">
            <h2 className="h4 text-ink dark:text-slate-100">Schedule III — Record of Customer Acceptance</h2>
            <SectionLinkButton sectionId="schedule-3" />
          </div>
          <p className="mt-2 body-sm text-slate-700 dark:text-slate-300">
            This Agreement is accepted electronically at account creation and, where amended, upon re-acceptance at next login (Clause 23.5). Acceptance applies to all Lease Orders placed under the account:
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="doc-table w-full text-sm">
              <thead>
                <tr>
                  <th scope="col">Particular</th>
                  <th scope="col">Details</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ['Customer name', 'Recorded on account creation'],
                  ['Customer ID', 'Assigned account ID'],
                  ['Registered email', 'Verified customer email'],
                  ['Acceptance event', 'Account creation / Re-acceptance at login'],
                  ['Acceptance method', 'Clickwrap checkbox / Electronic confirmation'],
                  ['Agreement version accepted', '1.0'],
                  ['Acceptance timestamp', 'Recorded at electronic acceptance (IST/UTC)'],
                  ['IP address and device of acceptance', 'Recorded client IP & browser metadata'],
                ].map(([label, val]) => (
                  <tr key={label}>
                    <th scope="row" className="font-medium text-slate-700 dark:text-slate-200">{label}</th>
                    <td className="font-mono text-slate-600 dark:text-slate-300">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 body-sm text-slate-700 dark:text-slate-300">
            By accepting, the Customer confirms review and acceptance of:
          </p>
          <ol className="mt-2.5 list-decimal space-y-1 pl-5 body-sm text-slate-700 dark:text-slate-300">
            <li>The Master IP Address Leasing Agreement.</li>
            <li>Schedule I — Acceptable Use Policy.</li>
            <li>Schedule II — Upstream Provider Requirements.</li>
            <li>The Privacy Policy published on the Platform.</li>
          </ol>
          <p className="mt-3 body-sm text-slate-700 dark:text-slate-300">
            The commercial and technical particulars of each purchase (IP addresses, subnet, designated Brokers, lease period, fees and taxes) are recorded in the relevant Lease Order and tax invoice on the Platform (Clause 11.1), and do not form part of this acceptance record.
          </p>
          <p className="mt-5 border-t border-slate-200/80 pt-3 text-center font-mono text-xs font-semibold tracking-[0.18em] text-slate-500 dark:border-white/10 dark:text-slate-400">
            END OF AGREEMENT
          </p>
        </LegalCard>
      ) : null}
    </PolicyShell>
  );
}

const privacyBlocks = [
  {
    id: 'privacy-1',
    title: '1. Account, KYC & tax particulars (Clauses 4.10, 12.8 & 20.1)',
    body: 'We collect your registered email address, mobile number, and optional GSTIN — plus PAN where required under applicable tax/KYC rules (mandatory before payment on any single invoice exceeding ₹2,00,000 including GST) — to provision services, send renewal notices, run sanctions/KYC screening, and issue GST invoices.',
  },
  {
    id: 'privacy-2',
    title: '2. Zero payload inspection & connection logging (Clause 20.6)',
    body: 'Your broker API connections are end-to-end TLS-encrypted; the Company does not access or inspect encrypted payloads, API keys, access tokens, or order contents. We log connections made through leased IP addresses (timestamps, source, and destination Broker service) and dashboard actions (such as revealing or copying Access Credentials) for billing, security, abuse prevention, and reconciliation.',
  },
  {
    id: 'privacy-3',
    title: '3. Lawful disclosures (Clauses 8.5 & 20.2)',
    body: 'Relevant subscriber and technical records may be shared with Upstream Providers (such as IPXO or LIRs), network operators, payment processors, RIRs, SEBI/exchanges, law enforcement agencies, or competent authorities only where reasonably necessary to investigate abuse, enforce the Agreement, or comply with applicable law.',
  },
  {
    id: 'privacy-4',
    title: '4. Retention & account closure (Clause 14.11)',
    body: 'Customer-initiated account closure is handled through customer support after settling active Lease Orders, outstanding dues, and any applicable credit balances. Statutory billing and security logs are retained as required by Indian law.',
  },
];

export function PrivacyPage() {
  useDocumentMeta({ title: seo.privacy.title, description: seo.home.description });
  const [selectedId, setSelectedId] = useState<string>('');
  const sections = useMemo<LegalSectionMeta[]>(
    () => privacyBlocks.map((b) => ({ id: b.id, label: b.title })),
    [],
  );

  return (
    <PolicyShell
      eyebrow="Legal · Version 1.0 · Effective Date: 1 December 2026"
      title="Privacy Policy"
      intro="How K&I Wealth Tech Private Limited collects, uses, logs, and protects your account, KYC, and connection metadata under Clause 20 and applicable Indian data protection law."
      sections={sections}
      activeSectionId={selectedId}
      onSelectSection={setSelectedId}
      asideFacts={[
        { label: 'Policy reference', value: 'Clause 20 · Ver 1.0' },
        { label: 'Effective date', value: '1 December 2026' },
        { label: 'Encrypted payloads', value: 'Zero inspection (TLS)' },
        { label: 'Account closure', value: 'Via support desk' },
      ]}
    >
      {privacyBlocks.map((block) => (
        <LegalCard key={block.id} id={block.id} activeId={selectedId}>
          <div className="flex items-start justify-between gap-3">
            <h2 className="h4">{block.title}</h2>
            <SectionLinkButton sectionId={block.id} />
          </div>
          <p className="mt-2.5 body-sm">{block.body}</p>
        </LegalCard>
      ))}
    </PolicyShell>
  );
}

const refundBlocks = [
  {
    id: 'refunds-1',
    title: 'Non-refundable once allotted (Clauses 15.1–15.2 & 10.6)',
    body: 'Fees paid for a Lease Period are non-refundable once the relevant IP addresses have been allotted — including where you no longer need them, terminate early without cause, or a designated Broker does not support, accept, or continue accepting the IP addresses (including IPv6). Always check Broker support before ordering.',
  },
  {
    id: 'refunds-2',
    title: 'Provisioning failure within 48 hours (Clauses 11.3 & 15.3)',
    body: 'Ordinarily IP addresses are allotted straight away. Where the Company is unable to complete allotment within 48 hours of payment confirmation due to circumstances within its reasonable control, it may offer replacement IP addresses, service credits, or a refund of the affected unutilised portion.',
  },
  {
    id: 'refunds-3',
    title: 'Upstream discontinuation & duplicate payments (Clauses 15.5–15.7)',
    body: 'If an Upstream Provider withdraws your IP block and no reasonably acceptable replacement is available, the Company may refund the prepaid unutilised Lease Period (net of amounts due). Verified duplicate or erroneous charges are refunded to the original payment method.',
  },
  {
    id: 'refunds-4',
    title: '7-day allotment-condition window (Clause 16.5)',
    body: 'IP addresses are provided "as is" and "as available" as at allotment. Any claim regarding IP condition as at allotment must be raised within seven (7) days of allotment; otherwise the IPs are deemed accepted.',
  },
];

export function RefundsPage() {
  useDocumentMeta({ title: seo.refunds.title, description: seo.home.description });
  const [selectedId, setSelectedId] = useState<string>('');
  const sections = useMemo<LegalSectionMeta[]>(
    () => refundBlocks.map((b) => ({ id: b.id, label: b.title })),
    [],
  );

  return (
    <PolicyShell
      eyebrow="Legal · Clauses 10.6, 11.3, 15 & 16.5"
      title="Refund & Cancellation Policy"
      intro={pricingCopy.smallPrint}
      sections={sections}
      activeSectionId={selectedId}
      onSelectSection={setSelectedId}
      asideFacts={[
        { label: 'Policy clauses', value: '10.6, 11.3, 15 & 16.5' },
        { label: 'Provisioning SLA', value: 'Within 48 hours' },
        { label: 'Inspection window', value: '7 days from allotment' },
        { label: 'IPv6 note', value: 'Verify broker support first' },
      ]}
    >
      {refundBlocks.map((block) => (
        <LegalCard key={block.id} id={block.id} activeId={selectedId}>
          <div className="flex items-start justify-between gap-3">
            <h2 className="h4">{block.title}</h2>
            <SectionLinkButton sectionId={block.id} />
          </div>
          <p className="mt-2.5 body-sm">{block.body}</p>
        </LegalCard>
      ))}
    </PolicyShell>
  );
}

const acceptableUseSections: LegalSectionMeta[] = [
  { id: 'aup-boundaries', label: 'Designated broker & family boundaries' },
  { id: 'aup-prohibited', label: 'Prohibited activities (items 1–15)' },
  { id: 'aup-sla', label: '24-hour abuse response SLA & enforcement' },
];

export function AcceptableUsePage() {
  useDocumentMeta({ title: seo.acceptableUse.title, description: seo.home.description });
  const [selectedId, setSelectedId] = useState<string>('');

  return (
    <PolicyShell
      eyebrow="Legal · Clauses 5–9 & Schedule I"
      title="Acceptable Use Policy"
      intro="Schedule I of the Master IP Address Leasing Agreement governing lawful, broker-designated use of QuantBridge dedicated static IPs."
      sections={acceptableUseSections}
      activeSectionId={selectedId}
      onSelectSection={setSelectedId}
      asideFacts={[
        { label: 'Schedule ref', value: 'Schedule I · Clauses 5–9' },
        { label: 'Permitted users', value: 'Account + immediate family' },
        { label: 'Abuse response SLA', value: 'Within 24 hours' },
        { label: 'Prohibited list', value: '15 strict items' },
      ]}
    >
      <LegalCard id="aup-boundaries" activeId={selectedId}>
        <div className="flex items-start justify-between gap-3">
          <h2 className="h4">Designated broker &amp; family boundaries (Clauses 5.2(m), 6 &amp; 10.2–10.4)</h2>
          <SectionLinkButton sectionId="aup-boundaries" />
        </div>
        <p className="mt-2.5 body-sm">
          Leased IP addresses are restricted technically and contractually to the Broker(s) designated on your account for trading by you and your immediate family (self, spouse, dependent children, dependent parents). Using or attempting to use an IP with an undesignated broker or service, or reselling/sub-leasing/sharing with third parties, is a material breach resulting in suspension or termination without refund.
        </p>
      </LegalCard>

      <LegalCard id="aup-prohibited" activeId={selectedId}>
        <div className="flex items-start justify-between gap-3">
          <h2 className="h4">Prohibited activities (Schedule I, Part B, items 1–15)</h2>
          <SectionLinkButton sectionId="aup-prohibited" />
        </div>
        <ul className="mt-3 space-y-1.5 body-sm text-slate-700 dark:text-slate-300">
          {scheduleOneProhibited.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </LegalCard>

      <LegalCard id="aup-sla" activeId={selectedId}>
        <div className="flex items-start justify-between gap-3">
          <h2 className="h4">24-hour abuse response SLA &amp; enforcement (Clauses 7.7 &amp; 13, Schedule I Part C–D)</h2>
          <SectionLinkButton sectionId="aup-sla" />
        </div>
        <p className="mt-2.5 body-sm">
          Customers must acknowledge and respond to any abuse notice or investigation request from QuantBridge within 24 hours (or sooner if required by an Upstream Provider or competent authority), bear reasonable remediation/delisting costs where attributable, and note that urgent threats may result in immediate suspension without prior notice.
        </p>
        <div className="mt-4 flex flex-wrap gap-4 border-t border-slate-200/80 pt-3.5 text-sm dark:border-white/10">
          <Link to={routes.graceSuspension} className="link-underline">
            Grace Period &amp; Suspension →
          </Link>
          <Link to={routes.terms} className="link-underline">
            Full Master Agreement →
          </Link>
        </div>
      </LegalCard>
    </PolicyShell>
  );
}

const graceBlocks = [
  {
    id: 'grace-1',
    title: 'No auto-renewal & courtesy reminders (Clause 11.6)',
    body: 'QuantBridge never auto-renews or auto-charges your card or UPI. Renewal occurs only when you initiate and complete payment. Reminder emails sent 7, 3, and 1 day before expiry are a courtesy only.',
  },
  {
    id: 'grace-2',
    title: '3-day Grace Period & credential disabling (Clauses 1.16 & 11.7)',
    body: 'Between expiry and renewal, your Access Credentials remain disabled so orders cannot route through an expired IP. You have a 3-day Grace Period after expiry to renew and keep the exact same IP address; when renewed during the Grace Period, the renewed Lease Period starts on the date of payment (not the previous expiry date).',
  },
  {
    id: 'grace-3',
    title: 'Post-grace release, quarantine & broker deregistration (Clauses 11.8 & 14.4)',
    body: 'If not renewed within the 3-day Grace Period, the IP address is released, may be quarantined for remediation (Clause 14.10), and may thereafter be allotted to another customer. Upon expiry or termination, you must remove the IP address from each designated Broker’s API or static-IP whitelisting settings; any risk from leaving a terminated IP registered with a Broker rests with you (Clause 14.4(g)).',
  },
  {
    id: 'grace-4',
    title: 'Suspension triggers (Clause 13)',
    body: 'Access may be suspended or disabled immediately without prior notice upon non-payment, chargeback, AUP/Agreement breach, blacklisting, upstream/RIR/authority direction, failure to assist in an abuse investigation, or attempted access to an undesignated broker.',
  },
];

export function GraceSuspensionPage() {
  useDocumentMeta({ title: seo.graceSuspension.title, description: seo.home.description });
  const [selectedId, setSelectedId] = useState<string>('');
  const sections = useMemo<LegalSectionMeta[]>(
    () => graceBlocks.map((b) => ({ id: b.id, label: b.title })),
    [],
  );

  return (
    <PolicyShell
      eyebrow="Legal · Clauses 11.6–11.9, 13 & 14"
      title="Grace Period & Suspension Policy"
      intro="How renewals, the 3-day Grace Period, disabled credentials, broker deregistration, and IP quarantine work."
      sections={sections}
      activeSectionId={selectedId}
      onSelectSection={setSelectedId}
      asideFacts={[
        { label: 'Policy clauses', value: '11.6–11.9, 13 & 14' },
        { label: 'Auto-renewal', value: 'Never auto-charged' },
        { label: 'Grace period', value: '3 days after expiry' },
        { label: 'Reminders', value: '7d, 3d, 1d before expiry' },
      ]}
    >
      {graceBlocks.map((block, idx) => (
        <LegalCard key={block.id} id={block.id} activeId={selectedId}>
          <div className="flex items-start justify-between gap-3">
            <h2 className="h4">{block.title}</h2>
            <SectionLinkButton sectionId={block.id} />
          </div>
          <p className="mt-2.5 body-sm">{block.body}</p>
          {idx === 3 ? (
            <div className="mt-4 flex flex-wrap gap-4 border-t border-slate-200/80 pt-3.5 text-sm dark:border-white/10">
              <Link to={routes.terms} className="link-underline">Read full Master Agreement →</Link>
              <Link to={routes.refunds} className="link-underline">Read Refunds →</Link>
            </div>
          ) : null}
        </LegalCard>
      ))}
    </PolicyShell>
  );
}
