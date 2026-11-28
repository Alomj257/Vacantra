// Default content for policy pages. Admins can override any of these by creating a page
// with the same slug in Admin → Pages. Placeholders: {{SITE_NAME}}, {{SITE_URL}}, {{EMAIL}}.

export const DEFAULT_PAGES = {
  'about-us': {
    title: 'About Us',
    metaDescription: 'Learn about Vacantra, our mission, how we curate job listings and how our free career tools work.',
    content: `## Who we are
{{SITE_NAME}} is a free job discovery platform built to help people find genuine work opportunities faster. We collect job openings from company career pages, public job boards and official notifications, organise them in one clean place, and present the details that matter: role, location, experience, skills, salary (when available) and the application deadline.

## Our mission
Job hunting is stressful enough without scrolling through dozens of websites. Our mission is to make the process simple, transparent and safe, so that every candidate can spend less time searching and more time preparing for the role they want.

## What we offer
- **Curated job listings** with short summaries, full descriptions, required experience, skills and deadlines.
- **Vacantra Resume Checker** that reviews your resume for ATS compatibility, keywords, structure and clarity, and gives practical suggestions.
- **Career resources** such as resume guides, interview preparation and job-search safety tips.
- **Job alerts newsletter** so you never miss a fresh opening.

## How we publish jobs
Our editorial team manually reviews each listing before it goes live. We link every job to the original application page so you always apply directly with the employer or the official source. We do not charge candidates to view or apply for any job, and we will never ask you for money.

## Editorial standards
We aim to keep every listing accurate and up to date. Jobs are removed or marked closed once the deadline has passed. If you spot an error or a suspicious listing, please tell us through the [contact page]({{SITE_URL}}/contact) and we will investigate promptly.

## Contact
Questions, feedback or partnership ideas? Reach us at {{EMAIL}}.`,
  },

  'privacy-policy': {
    title: 'Privacy Policy',
    metaDescription: 'How Vacantra collects, uses and protects your personal information, including cookies and Google AdSense.',
    content: `**Last updated:** {{DATE}}

This Privacy Policy explains how {{SITE_NAME}} ("we", "us", "our") collects, uses and protects information when you visit {{SITE_URL}} (the "Site"). By using the Site you agree to the practices described here.

## Information we collect
- **Information you give us:** your email address when you subscribe to job alerts, and your name, email and message when you contact us.
- **Resume Checker uploads:** when you use the Vacantra Resume Checker, the text of your resume is sent to our AI provider to generate feedback. We do not store your resume or the analysis result on our servers after the response is returned.
- **Automatically collected data:** IP address, browser type, device information, pages visited and referring URLs, collected through server logs, cookies and analytics tools.

## How we use information
- To provide, maintain and improve the Site and its features.
- To send job alerts and updates you have asked for (you can unsubscribe at any time).
- To respond to your questions and requests.
- To detect and prevent abuse, spam and security issues.
- To display advertising and measure its performance.

## Cookies and similar technologies
We use cookies to remember preferences, understand how the Site is used and show advertising. You can control cookies through your browser settings and our cookie banner. See our [Cookie Policy]({{SITE_URL}}/cookie-policy) for details.

## Google AdSense and third-party advertising
We use Google AdSense to display ads. Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this and other websites. Google's use of advertising cookies enables it and its partners to serve ads based on your visit to the Site and/or other sites on the Internet.

You may opt out of personalised advertising by visiting [Google Ads Settings](https://adssettings.google.com). You can also opt out of third-party vendors' use of cookies for personalised advertising by visiting [www.aboutads.info](https://www.aboutads.info). To learn how Google uses data from sites that use its services, visit [Google's Privacy & Terms](https://policies.google.com/technologies/partner-sites).

## Sharing of information
We do not sell your personal information. We share data only with service providers who help us run the Site (hosting, analytics, advertising, email delivery and AI processing), when required by law, or to protect our rights and users.

## Data retention
Newsletter emails are kept until you unsubscribe. Contact messages are kept for as long as needed to respond and for record-keeping. Server logs are kept for a limited period for security purposes.

## Your rights
Depending on where you live, you may have the right to access, correct, delete or restrict the use of your personal data, or to withdraw consent. To exercise these rights, contact us at {{EMAIL}}.

## Children's privacy
The Site is not directed to children under 13 and we do not knowingly collect their personal information.

## External links
Job listings link to third-party websites. We are not responsible for their content or privacy practices; please read their policies before sharing personal data.

## Changes to this policy
We may update this policy from time to time. The "last updated" date above shows when it was last revised.

## Contact us
For any privacy-related questions, email {{EMAIL}}.`,
  },

  'terms-and-conditions': {
    title: 'Terms & Conditions',
    metaDescription: 'The terms and conditions for using the Vacantra website and its services.',
    content: `**Last updated:** {{DATE}}

Welcome to {{SITE_NAME}}. By accessing or using {{SITE_URL}} you agree to these Terms & Conditions. If you do not agree, please do not use the Site.

## Use of the Site
You may use the Site for lawful, personal, non-commercial job-search purposes. You agree not to scrape, copy or republish our content in bulk, interfere with the Site's operation, attempt unauthorised access, or use the Site to send spam or fraudulent content.

## Job listings
{{SITE_NAME}} is an information platform. We do not employ candidates, we are not a recruitment agency, and we do not guarantee any job, interview or outcome. Listings are collected from third-party sources and may change or close without notice. Always verify details on the employer's official website before applying.

## No fees from candidates
We never charge candidates for applying or for any job. If anyone asks you for money in our name, do not pay and report it to us immediately.

## Vacantra Resume Checker
The Resume Checker provides automated suggestions generated by an AI model. Results are for guidance only, may contain errors, and do not guarantee better hiring outcomes. You are responsible for the accuracy of your resume and for deciding which suggestions to apply. Do not upload documents containing sensitive information you are not comfortable processing through a third-party AI service.

## Intellectual property
All original content, design and branding on the Site belong to {{SITE_NAME}} or its licensors. Company names and logos belong to their respective owners and are used for identification only.

## Third-party links and advertising
The Site contains links to external websites and advertisements served by third parties. We do not control or endorse them and are not liable for any loss arising from your use of them.

## Disclaimer of warranties and limitation of liability
The Site is provided "as is" without warranties of any kind. To the maximum extent permitted by law, {{SITE_NAME}} is not liable for any direct or indirect damages arising from your use of the Site or reliance on its content.

## Changes
We may modify these terms at any time. Continued use of the Site after changes means you accept the updated terms.

## Contact
Questions about these terms? Email {{EMAIL}}.`,
  },

  disclaimer: {
    title: 'Disclaimer',
    metaDescription: 'Important disclaimer about job listings, accuracy of information and third-party links on Vacantra.',
    content: `**Last updated:** {{DATE}}

The information on {{SITE_URL}} is provided for general informational purposes only.

## Job information
We collect job details from public and official sources and review them before publishing, but we cannot guarantee that every detail (salary, location, eligibility, deadline, vacancy status) is complete, current or error-free. Employers may change or withdraw a vacancy at any time. Please confirm all details on the official application page before you apply.

## No employment relationship
{{SITE_NAME}} is not an employer or recruiter. We are not responsible for hiring decisions, interview outcomes or any agreement between you and an employer.

## Beware of fraud
Genuine employers do not ask candidates to pay a fee for an interview, training, uniform, security deposit or "registration". Never share bank details, OTPs or ID documents with anyone you have not verified. If a listing looks suspicious, report it to us at {{EMAIL}}.

## External links
Our listings and articles link to external websites that we do not own or control. We are not responsible for their content, availability or privacy practices.

## Career advice
Articles and AI-generated resume feedback are for general guidance and are not professional, legal or financial advice.

## Advertising
The Site may display advertisements from Google AdSense and other networks. Ads are served by third parties and their appearance does not imply our endorsement.

## Contact
For corrections or concerns, write to {{EMAIL}}.`,
  },

  'cookie-policy': {
    title: 'Cookie Policy',
    metaDescription: 'How Vacantra uses cookies and similar technologies, and how you can control them.',
    content: `**Last updated:** {{DATE}}

This Cookie Policy explains how {{SITE_NAME}} uses cookies and similar technologies on {{SITE_URL}}.

## What are cookies?
Cookies are small text files stored on your device when you visit a website. They help the site work properly, remember your preferences and understand how visitors use it.

## Types of cookies we use
- **Essential cookies:** required for core features such as security and remembering your cookie choice.
- **Analytics cookies:** help us understand which pages are popular so we can improve the Site.
- **Advertising cookies:** used by Google AdSense and its partners to show and measure ads and, where permitted, to personalise them.

## Managing cookies
You can accept or decline non-essential cookies using our cookie banner. You can also delete or block cookies in your browser settings; some parts of the Site may not work correctly if you do. To opt out of personalised ads, visit [Google Ads Settings](https://adssettings.google.com) or [www.aboutads.info](https://www.aboutads.info).

## Third-party cookies
Third-party vendors, including Google, place cookies on your browser when you view pages that contain their ads or tools. We do not control these cookies; please review the relevant third-party policies.

## Updates
We may update this policy as our practices or the law change. Check this page for the latest version.

## Contact
Questions? Email {{EMAIL}}.`,
  },

  'advertise-with-us': {
    title: 'Advertise With Us',
    metaDescription: 'Promote your hiring brand or services to job seekers on Vacantra.',
    content: `## Reach active job seekers
{{SITE_NAME}} is visited by people who are actively looking for their next role. If you are an employer, training institute or career-services company, you can reach this audience through sponsored listings and promotional placements.

## Options
- **Featured job listings** pinned at the top of search results.
- **Sponsored articles** written to be genuinely useful for candidates and clearly labelled as sponsored.
- **Newsletter mentions** in our job alerts email.

## Our standards
All sponsored content is clearly labelled. We do not promote job offers that charge candidates fees, and we reserve the right to decline any promotion.

## Get in touch
Email {{EMAIL}} with your requirements and we will reply with details.`,
  },
};

export function fillPlaceholders(text, { siteName, siteUrl, email }) {
  const date = new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  return String(text)
    .replaceAll('{{SITE_NAME}}', siteName)
    .replaceAll('{{SITE_URL}}', siteUrl)
    .replaceAll('{{EMAIL}}', email || `contact@${siteUrl.replace(/^https?:\/\//, '').replace(/^www\./, '')}`)
    .replaceAll('{{DATE}}', date);
}
