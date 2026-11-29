// Default content for the site's policy and trust pages. They are copied into the database by
// `npm run seed:pages` (or the "Load default pages" button in Admin -> Pages) and can then be edited there.
// Placeholders: {{SITE_NAME}}, {{SITE_URL}}, {{EMAIL}}, {{DATE}}.

export const DEFAULT_PAGES = {
  'about-us': {
    title: 'About Us',
    metaDescription: 'Vacantra is a free job discovery platform for India. Learn who we are, how we find and check job listings, how our free career tools work and how we keep the site free.',
    content: `## Who we are
{{SITE_NAME}} is a free job discovery platform built for people who are looking for their next opportunity in India. We bring genuine job openings, a free resume checker and practical career advice together in one clean place, so that job seekers spend less time hunting across websites and more time preparing and applying.

We started with a simple observation. Looking for a job is already stressful. Open any large job portal and you will find duplicate listings, expired vacancies, vague descriptions and, too often, offers that exist only to collect a fee. We wanted a place where listings are readable, deadlines are visible and every job points to the original application page, so that you always apply through the employer's own channel.

## Our mission
To make job searching clearer, fairer and safer. We want a fresher in a small town and an experienced professional in a big city to have the same quality of information about a job before they spend an hour applying for it.

## What you will find on {{SITE_NAME}}
- **Curated job listings.** Each listing has a short summary, a full description, the location and work mode, experience and education needed, skills, salary where the employer shares it, the number of openings and the last date to apply.
- **Search and filters.** Filter by category, job type, work mode (on-site, hybrid, remote) and experience level, and save jobs on your device to apply later.
- **The {{SITE_NAME}} Resume Checker.** Upload your resume and get an ATS-style score, strengths, specific improvements, missing keywords and suggested rewrites. It is free and does not need an account.
- **Career advice.** Original guides on resumes, interviews, salary conversations, job search strategy, workplace skills and staying safe from job scams.
- **Success stories.** Short, real experiences from job seekers who shared how they found their next role.
- **Job alerts.** A free email with new openings and one useful career tip, which you can leave at any time.
- **Post a job.** Employers can send us an opening through a simple form. Our team reviews each submission before anything is published.

## How we find and publish jobs
Listings come from company career pages, official recruitment notices and trusted job boards, and from employers who submit openings directly. Our editors read each listing before it goes live. We check that the role is described clearly, that the company is real and traceable, and that the application link leads to the employer or the original source.

We remove or mark a job as closed once the deadline has passed. When something looks wrong, such as a salary far above the market rate, a request for money, or a company we cannot verify, we do not publish it. You can read more on our [Editorial Policy]({{SITE_URL}}/editorial-policy) and in [How We Check Jobs]({{SITE_URL}}/how-we-check-jobs).

## Our promise on fees
We never charge candidates to apply for a job, to view a job or to get an interview. If someone asks you for money in our name, do not pay. Please report it to us at {{EMAIL}}.

## How {{SITE_NAME}} is funded
The site is free to use. We earn a small amount from advertising shown on the site, including Google AdSense, and from clearly labelled sponsored placements. Advertising never decides which jobs we publish or how we rank them, and sponsored content is always marked as sponsored. See [Advertise With Us]({{SITE_URL}}/advertise-with-us) for how this works.

## The people behind the site
{{SITE_NAME}} is run by a small editorial and product team in India. Our articles are written and reviewed by the editorial team, with practical experience in hiring, resume screening and career coaching. Where articles reflect general guidance rather than professional advice, we say so.

## Our values
- **Clarity over clutter.** Plain language, visible deadlines and honest summaries.
- **Safety first.** We would rather publish fewer jobs than list a doubtful one.
- **Respect for your time and data.** We collect as little personal information as we can, and we do not sell it. Read our [Privacy Policy]({{SITE_URL}}/privacy-policy).
- **Useful, original content.** Our articles are written for real situations, not to fill space.

## Get in touch
We would like to hear from you, whether it is a correction, a suggestion or a partnership idea. Visit our [Contact page]({{SITE_URL}}/contact) or write to {{EMAIL}}.`,
  },

  'privacy-policy': {
    title: 'Privacy Policy',
    metaDescription: 'How Vacantra collects, uses, stores and protects your personal information, including cookies, analytics, Google AdSense, email alerts and the Resume Checker.',
    content: `**Last updated:** {{DATE}}

This Privacy Policy explains how {{SITE_NAME}} ("we", "us", "our") collects, uses, shares and protects information when you visit {{SITE_URL}} (the "Site") or use our features. By using the Site you agree to the practices described here. If you do not agree, please do not use the Site.

## Summary
- We collect only what we need to run the Site, answer you and show relevant content.
- We do not sell your personal information.
- Our visitor counter is anonymous and does not use cookies.
- Advertising, including Google AdSense, uses cookies that you can control.
- Your resume is used only to produce your report and is not stored by us.

## Information we collect

### Information you give us
- **Job alerts.** Your email address when you subscribe.
- **Contact form.** Your name, email address and message when you write to us.
- **Post a job form.** Your name, email, phone number (optional), company details and the job information you submit.
- **Success stories.** If you share a story, the details you choose to give us, such as your name, role and a short quote. We publish a story only with your agreement.

### Resume Checker
When you use the {{SITE_NAME}} Resume Checker, the text of your resume (and any role or job description you add) is sent to a third-party AI service to generate your feedback. We do not keep your resume file or the generated report on our servers after your result is returned to you. Please do not upload documents that contain information you are not comfortable sharing with a third-party processor, such as government ID numbers or bank details. You can remove sensitive details from your resume before checking it.

### Information collected automatically
- **Technical data** such as your IP address, browser type, device type, operating system and the pages you request, which appear in server logs.
- **Visitor statistics.** We count unique visitors in an anonymous way. Each visit is represented by a one-way hash made from technical details and the date, which changes every day. We do not use cookies for this counter, we do not store your IP address in it, and we cannot identify you from it. We also record broad referral sources, for example whether a visit came from a search engine or a shared WhatsApp link.
- **Cookies and similar technologies** used for preferences, analytics and advertising, described in our [Cookie Policy]({{SITE_URL}}/cookie-policy).

## How we use information
- To provide, maintain and improve the Site and its features.
- To publish jobs and articles and to review job submissions.
- To send the job alerts and updates you asked for.
- To reply to your questions, feedback and requests.
- To understand how the Site is used and to fix problems.
- To detect, prevent and investigate spam, fraud and security incidents.
- To display advertising and measure how it performs.
- To meet legal obligations.

## Legal basis
Where the law requires a legal basis, we rely on your consent (for example, for email alerts and non-essential cookies), our legitimate interest in running and improving a safe service, performance of a request you make, and compliance with legal duties. Where consent is the basis, you can withdraw it at any time.

## Cookies and advertising
We use cookies and similar tools to remember preferences, understand usage and show advertising. You can accept or decline non-essential cookies in our banner and manage cookies in your browser.

### Google AdSense and other advertisers
We use Google AdSense and may use other advertising networks. Third-party vendors, including Google, use cookies to serve ads based on a user's prior visits to this and other websites. Google's use of advertising cookies enables it and its partners to serve ads to you based on your visit to this Site and other sites on the Internet.

You can opt out of personalised advertising by visiting [Google Ads Settings](https://adssettings.google.com). You can also opt out of some third-party vendors' use of cookies for personalised advertising at [www.aboutads.info](https://www.aboutads.info). To learn how Google uses data from sites that use its services, see [How Google uses information from sites or apps that use our services](https://policies.google.com/technologies/partner-sites).

## Who we share information with
We do not sell your personal information. We share it only with:
- **Service providers** who help us run the Site, such as hosting, database, image storage (Cloudinary), email delivery, analytics, advertising and AI processing providers. They may use the data only to provide services to us.
- **Authorities or other parties** when required by law, to enforce our terms or to protect the rights, safety and security of our users and the Site.
- **A successor** if the Site is transferred as part of a merger or sale, in which case this policy continues to apply.

## Data retention
- Email alert subscriptions are kept until you unsubscribe.
- Contact messages and job submissions are kept for as long as needed to respond, keep records and prevent abuse.
- Anonymous visitor statistics are kept for up to about 13 months.
- Server logs are kept for a limited period for security and troubleshooting.
We delete or anonymise personal information when it is no longer needed.

## Security
We use reasonable technical and organisational measures, such as encrypted connections, restricted admin access and limits on repeated requests, to protect information. No online service can be completely secure, so we cannot guarantee absolute security.

## Your rights and choices
Depending on where you live and the law that applies, you may have the right to access, correct or delete your personal data, to withdraw consent, to object to or restrict certain uses, and to complain to a data protection authority. This may include rights under India's Digital Personal Data Protection Act, 2023, where it applies. To use any of these rights, or to unsubscribe from alerts (there is also an unsubscribe link in every email), contact us at {{EMAIL}}. We may need to verify your identity before acting on a request.

## Children's privacy
The Site is not directed to children under 13, and we do not knowingly collect their personal information. If you believe a child has given us personal information, please contact us and we will delete it.

## International transfers
Our service providers may process information in countries other than your own. Where this happens, we take steps to ensure that your information remains protected.

## Links to other websites
Job listings and articles contain links to websites we do not own or control. We are not responsible for their content or privacy practices. Please read their policies before sharing personal information.

## Changes to this policy
We may update this policy from time to time. The "last updated" date at the top shows when it was last revised. If we make significant changes, we will highlight them on the Site.

## Contact and grievances
If you have any question, complaint or request about privacy, write to us at {{EMAIL}} or use the [Contact page]({{SITE_URL}}/contact). We aim to respond within a reasonable time, usually within a few business days.`,
  },

  'terms-and-conditions': {
    title: 'Terms & Conditions',
    metaDescription: 'The terms that apply when you use the Vacantra website, job listings, resume checker, newsletter and other services.',
    content: `**Last updated:** {{DATE}}

Welcome to {{SITE_NAME}}. These Terms & Conditions ("Terms") govern your access to and use of {{SITE_URL}} (the "Site") and the services we offer on it. By using the Site you agree to these Terms and to our [Privacy Policy]({{SITE_URL}}/privacy-policy). If you do not agree, please do not use the Site.

## 1. About the Site
{{SITE_NAME}} is an online information platform that publishes job listings, career advice, success stories and free tools. We are not an employer, a recruitment or placement agency, or a party to any arrangement between you and an employer.

## 2. Who may use the Site
You must be at least 16 years old, or have the permission of a parent or guardian, to use the Site. You agree to provide accurate information whenever you submit anything to us.

## 3. Acceptable use
You agree not to:
- scrape, copy, republish or sell our content in bulk, or build a competing database from it, without written permission;
- interfere with the Site's operation, security or performance, or try to gain unauthorised access to any part of it;
- send spam, malware, false, defamatory, discriminatory or unlawful content through our forms;
- post a job or send information that you know to be fake, misleading or that asks candidates for money;
- impersonate any person or organisation;
- use the Site in a way that breaks any applicable law.
We may block access, remove content or take other action if we believe these Terms have been broken.

## 4. Job listings
Listings are collected from employers, official notices and third-party sources and are reviewed by our editors, but we cannot guarantee that any listing is complete, accurate or still open. Details such as salary, location, eligibility and deadlines can change without notice. Always confirm the details on the employer's official application page before you apply. We do not guarantee that you will receive an interview, offer or any specific result.

## 5. No fees from candidates
We never charge candidates to apply for jobs or to use our listings. If anyone claims to represent {{SITE_NAME}} and asks you for money, do not pay and report it to {{EMAIL}}.

## 6. Posting a job
Employers who submit a job through our form confirm that they have the right to advertise the role, that the information is accurate, and that the job does not require candidates to pay any fee. We review every submission and may edit, decline, delay or remove a listing at our discretion. Submitting a job does not guarantee that it will be published. Submissions are free unless we agree otherwise in writing.

## 7. {{SITE_NAME}} Resume Checker
The Resume Checker produces automated suggestions using an AI service. The output is for general guidance only. It may contain mistakes, and it cannot guarantee interviews, offers or any hiring outcome. You are responsible for the accuracy of your resume and for deciding which suggestions to use. Do not upload information that you do not have the right to share or that you are not comfortable having processed by a third-party service. We rate-limit usage to keep the tool available to everyone.

## 8. User submissions and success stories
If you send us a story, testimonial or other content, you confirm that it is truthful, that you wrote it or have permission to share it, and you give us a non-exclusive, worldwide, royalty-free licence to publish, edit for length and clarity, and display it on the Site. You can ask us to remove it at any time by writing to {{EMAIL}}.

## 9. Intellectual property
The Site's original text, articles, design, graphics, logo and software are owned by {{SITE_NAME}} or its licensors and are protected by copyright and other laws. You may view and share links to our pages and quote short extracts with credit and a link. Any other use needs our written permission. Company names, trademarks and logos shown on job listings belong to their owners and appear for identification only.

## 10. Third-party links and advertising
The Site contains links to third-party websites and advertisements from networks such as Google AdSense. We do not control or endorse them, and we are not responsible for their content, products, services or privacy practices. Any dealings you have with third parties are between you and them.

## 11. Disclaimer of warranties
The Site and its content are provided "as is" and "as available" without warranties of any kind, whether express or implied, including accuracy, availability, fitness for a particular purpose and non-infringement. See our [Disclaimer]({{SITE_URL}}/disclaimer) for more.

## 12. Limitation of liability
To the fullest extent permitted by law, {{SITE_NAME}}, its owners, team members and partners are not liable for any indirect, incidental, special or consequential loss, or for loss of income, data or opportunity, arising from your use of or inability to use the Site, from reliance on any content, or from any dealings with employers or other third parties.

## 13. Indemnity
You agree to protect {{SITE_NAME}} from claims, losses and expenses arising from your breach of these Terms or your misuse of the Site.

## 14. Changes to the Site and the Terms
We may change, suspend or stop any part of the Site at any time. We may also update these Terms. The "last updated" date shows the current version, and continued use after a change means you accept it.

## 15. Governing law
These Terms are governed by the laws of India. Courts in India will have jurisdiction over any dispute, subject to any rights you have under mandatory consumer laws.

## 16. Contact
Questions about these Terms? Write to {{EMAIL}} or use our [Contact page]({{SITE_URL}}/contact).`,
  },

  disclaimer: {
    title: 'Disclaimer',
    metaDescription: 'Important notes about job listings, the accuracy of information, career advice, AI resume feedback, advertising and third-party links on Vacantra.',
    content: `**Last updated:** {{DATE}}

The information on {{SITE_URL}} is provided for general informational purposes only. Please read this disclaimer carefully before relying on anything you find on the Site.

## Job information
We collect job details from official and public sources and from employers, and our editors review them before publishing. Even so, we cannot guarantee that every detail, including salary, location, eligibility, vacancy status and deadlines, is complete, current or error-free. Employers may change or withdraw a vacancy at any time, and some details may differ from what is shown here. Always confirm the information on the official application page before you apply.

## We are not an employer or recruiter
{{SITE_NAME}} does not hire candidates, shortlist applicants or take part in interviews and selection. We are not responsible for hiring decisions, interview outcomes, offers, salary, working conditions or any agreement between you and an employer.

## Be careful with job offers
Genuine employers do not charge candidates a fee for an interview, training, uniform, kit, security deposit or "registration". Never share bank details, card numbers, passwords or OTPs with anyone you have not verified. Take the time to check a company before sharing identity documents. Our guides on [verifying jobs]({{SITE_URL}}/how-we-check-jobs) can help. If you see a listing that looks suspicious, please report it to us at {{EMAIL}}.

## Career advice and articles
Articles, guides and tips on the Site reflect general experience and public information. They are not professional, legal, financial, tax or medical advice. Rules about notice periods, salary components, taxes and employment contracts vary between organisations and change over time, so please check the current rules or consult a qualified professional for your own situation.

## Resume Checker and AI-generated feedback
The {{SITE_NAME}} Resume Checker uses automated analysis. Scores and suggestions are estimates intended to help you improve your resume. They are not a guarantee that any employer or applicant tracking system will rank or shortlist you, and they may sometimes be inaccurate or incomplete. Use your own judgement, and never add skills or experience you do not have.

## Success stories and testimonials
Success stories are shared by individuals about their own experience. Results vary and are not a promise of what you will achieve.

## External links
Our listings and articles link to websites we do not own or control. We are not responsible for their content, accuracy, availability or privacy practices, and a link does not mean we endorse the site or what it offers.

## Advertising and sponsored content
The Site shows advertising, including from Google AdSense and other networks, and may carry sponsored placements that are clearly labelled. Advertisers do not influence our job listings or editorial content, and the appearance of an advertisement does not mean we endorse the product or service.

## Limitation of liability
To the fullest extent permitted by law, we accept no liability for any loss or damage, whether direct or indirect, arising from your use of the Site or reliance on its content. By using the Site you accept this disclaimer.

## Corrections
We want to keep the Site accurate. If you notice an error or an out-of-date listing, please tell us at {{EMAIL}} or through the [Contact page]({{SITE_URL}}/contact) and we will review it promptly.`,
  },

  'cookie-policy': {
    title: 'Cookie Policy',
    metaDescription: 'What cookies and similar technologies Vacantra uses, why we use them, and how you can accept, decline or manage them.',
    content: `**Last updated:** {{DATE}}

This Cookie Policy explains what cookies and similar technologies are, how {{SITE_NAME}} uses them on {{SITE_URL}}, and the choices you have. It should be read together with our [Privacy Policy]({{SITE_URL}}/privacy-policy).

## What are cookies?
Cookies are small text files that a website places on your device when you visit it. They are widely used to make websites work, to remember your preferences, to understand how a site is used and to show advertising. Similar technologies include local storage in your browser, pixels and tags.

## Why we use them
We use these technologies to:
- keep the Site secure and working properly;
- remember choices you make, such as your cookie preference and the jobs you have saved on your device;
- understand which pages and features are useful, so that we can improve them;
- show and measure advertising that helps keep the Site free.

## Types we use

### Essential
These are needed for basic features and security, such as remembering your cookie choice or keeping the admin area secure. They do not need your consent, and the Site may not work correctly without them.

### Preferences and local storage
We store a small amount of information in your browser, for example the jobs you save (they stay on your device and are not sent to us) and whether you have dismissed the cookie banner.

### Analytics and measurement
We count unique visitors in an anonymous way that does not use cookies. We may also use analytics tools, if enabled, to see which pages are visited, how long people stay and where they come from. This information is used in aggregate.

### Advertising
Our advertising partners, including Google AdSense, may set cookies or use similar technologies to show ads, limit how often you see an ad, measure performance and, where allowed, personalise ads based on your previous visits to this and other websites.

## Third-party cookies
Third parties such as Google place cookies on your browser when you view pages that contain their ads or tools. We do not control these cookies. Please read the relevant policies, such as [How Google uses cookies](https://policies.google.com/technologies/cookies), to learn more.

## Your choices
- **Cookie banner.** When you first visit, you can accept all cookies or choose essential only. You can clear your browser data to see the banner again.
- **Browser settings.** Most browsers let you block or delete cookies. Check the help section of your browser for steps. Blocking all cookies may stop some parts of the Site from working.
- **Personalised ads.** You can opt out of personalised advertising through [Google Ads Settings](https://adssettings.google.com) or [www.aboutads.info](https://www.aboutads.info).
- **Do not track.** Our anonymous visitor counter does not track you across sites.

## How long cookies last
Session cookies are deleted when you close your browser. Persistent cookies stay on your device for a set period, or until you delete them. Advertising cookies set by third parties usually last from a few days to about two years, depending on the provider.

## Changes to this policy
We may update this policy when our practices or the law change. The "last updated" date shows the latest version.

## Contact
If you have questions about cookies, write to {{EMAIL}}.`,
  },

  'advertise-with-us': {
    title: 'Advertise With Us',
    metaDescription: 'Promote your company, training institute or career service to job seekers in India with featured jobs, sponsored articles and newsletter placements on Vacantra.',
    content: `## Reach people who are actively looking
{{SITE_NAME}} is visited by people who are searching for a job, comparing roles and preparing their applications. They read our listings, use our resume checker and follow our career guides. If you are an employer, a training institute, a college, or a career-services company, advertising with us puts your brand in front of a relevant and engaged audience.

## Who our audience is
- Freshers and final-year students looking for their first job or internship
- Experienced professionals looking for a better role or a change of field
- Candidates searching for remote, hybrid and part-time work
- People preparing resumes and interviews

## Ways to advertise

### Featured job listings
Pin a job to the top of the search results and the home page with a "Featured" label. This works well for urgent hiring and for roles that are hard to fill.

### Sponsored articles
We can publish a useful, well-researched article that mentions your brand or service. We work with you on the topic, we write and edit it so that it reads like our other guides, and we label it clearly as sponsored. Articles that are purely promotional are not accepted.

### Newsletter placement
Reach subscribers of our job alerts email with a short sponsored mention and a link.

### Display advertising
Banner placements are available in selected positions on listing, article and tool pages.

## How it works
1. **Tell us what you need.** Email {{EMAIL}} with your company, goals, dates and budget.
2. **We reply with options.** You get a clear proposal with the formats, the timing and the price.
3. **We prepare the creative.** We review your material to be sure it meets our standards.
4. **We publish and report.** After the campaign, we share how it performed.

## Our standards
- **Clear labelling.** Sponsored content is always marked as sponsored or advertisement.
- **Editorial independence.** Advertisers cannot change our job listings, rankings or article opinions.
- **Candidate safety.** We do not accept promotions for jobs that charge candidates fees, guarantee placements for payment, or promise unrealistic income.
- **Truthful claims.** Every claim in an advertisement must be accurate and be something you can support.
- **Right to decline.** We may refuse or remove any advertisement that does not meet these standards.

## What we do not accept
- Offers that ask job seekers for money to get a job
- Misleading or unverifiable earnings claims
- Adult, gambling, illegal or harmful products
- Content that discriminates or deceives

## Pricing
Pricing depends on the format, the length and the position. Email us for a current rate card. We are happy to suggest a small trial so that you can see results before committing to a larger plan.

## Talk to us
Write to {{EMAIL}} or use our [Contact page]({{SITE_URL}}/contact). Please include your company name, website and what you would like to promote.`,
  },

  'editorial-policy': {
    title: 'Editorial Policy',
    metaDescription: 'How Vacantra researches, writes, checks and updates job listings and career articles, how we handle corrections and sponsored content, and how we use AI.',
    content: `**Last updated:** {{DATE}}

Trust is the most important thing a job site has. This policy explains the standards that our editorial team follows when it publishes job listings, career advice and tools on {{SITE_NAME}}.

## Our editorial principles
- **Be accurate.** We check facts, figures and claims before publishing and correct errors openly.
- **Be useful.** Every article and listing must help a job seeker make a better decision or take a clear next step.
- **Be independent.** Advertising and sponsorship never decide what we publish or what we recommend.
- **Be honest about limits.** If we do not know something, or if rules differ between employers, we say so.
- **Protect readers.** We avoid anything that could lead a reader to lose money, data or time to a scam.

## How job listings are created
1. **Sourcing.** Jobs come from official career pages, recruitment notices, trusted boards and employer submissions.
2. **Review.** An editor reads the listing, confirms that the role and company are real, and checks the application link.
3. **Editing.** We rewrite summaries for clarity and keep the original details accurate. We do not invent salary, vacancies or requirements.
4. **Publishing.** Listings show the deadline, the source link and the date they were posted.
5. **Maintenance.** Listings are removed or marked closed when the deadline passes or when we learn that a vacancy has been filled.

Employers who submit a job through our form are reviewed in the same way. We may decline, edit or delay any submission.

## How articles are written
Our career articles are written by the editorial team, drawing on public information, hiring practice and common situations job seekers face. Each article is planned around a real question, such as how to explain a career gap or how to negotiate a salary, and is reviewed for accuracy and clarity before it is published. We do not publish articles that exist only to repeat keywords. Where an article touches areas that change, such as taxes, labour rules or portal features, we encourage readers to confirm the current position.

## Updates and corrections
We review important articles and listings regularly. If we find or are told about a mistake, we correct it quickly and, for significant changes, we note the change. To report an error, write to {{EMAIL}} with the page link and the correction you suggest.

## Sponsored content and advertising
Sponsored posts and placements are always labelled. Advertisers cannot approve or alter our editorial content. We do not accept sponsorship from companies that charge candidates for jobs. See [Advertise With Us]({{SITE_URL}}/advertise-with-us).

## Conflicts of interest
Our editors must disclose any personal or financial interest that could affect their work on a topic or a company, and they will not handle that item. We do not accept gifts or payment in return for listing a job or writing about a company.

## Use of AI
The {{SITE_NAME}} Resume Checker uses an AI service to produce feedback for users. We label this clearly, and we tell users that results are guidance and not a guarantee. We do not publish job listings, articles or success stories that are generated automatically without human review.

## Success stories
We publish success stories only with the consent of the person who shared them. We may edit for length and clarity, but we do not change the meaning. We do not invent testimonials.

## Feedback
We welcome questions and suggestions. Contact us at {{EMAIL}} or through the [Contact page]({{SITE_URL}}/contact).`,
  },

  'how-we-check-jobs': {
    title: 'How We Check Jobs and Stay Safe',
    metaDescription: 'How Vacantra reviews job listings, the warning signs of fake offers, what to check before you apply, and how to report a suspicious job.',
    content: `Job scams are a real risk, especially for freshers and people who are in a hurry to find work. Here is how we try to keep {{SITE_NAME}} safe, and how you can protect yourself.

## What we check before publishing
- **The company is real.** We look for a working website, a verifiable presence and a trace in public records or professional networks.
- **The source is clear.** Listings link to the employer's own career page, an official notice or the original posting.
- **The details make sense.** We look for a clear job description, realistic pay and requirements that match the role.
- **No payment from candidates.** We do not publish jobs that ask for a registration fee, deposit, training charge or any money from candidates.
- **No suspicious contact methods.** We are careful with listings that only ask candidates to contact someone on a messaging app.

## Common warning signs
- You are asked to pay for training, a kit, registration or "verification".
- The recruiter writes from a free email address, not a company domain.
- You receive an offer without an interview, or after a short chat on a messaging app.
- The salary is much higher than normal for the role and your experience.
- You are pressured to accept quickly or to share OTPs, passwords or bank details.
- The offer letter has spelling mistakes, a vague job title or no company address.

## A quick check you can do in ten minutes
1. Search for the company yourself, without using the links in the message.
2. Compare the email domain with the official website, letter by letter.
3. Look for the company on professional networks and on the government company registry.
4. Call the official phone number on the company's own website to confirm the opening.
5. Read the offer letter for pay, location, notice period and any agreement terms.

We explain these steps in more detail in our guide, [Fake Offer Letters: How to Verify a Company]({{SITE_URL}}/blog).

## Protect your documents and data
Share your resume freely, but wait until you have a verified offer before giving identity documents, and share bank details only for payroll after you have joined. Never share OTPs, card numbers, PINs or passwords with anyone, whatever the reason given.

## If something goes wrong
- Stop all contact and do not make further payments.
- Tell your bank straight away.
- In India, call the National Cyber Crime Helpline at 1930 and file a report at cybercrime.gov.in.
- Keep screenshots, messages and receipts as evidence.
- Report the listing to us at {{EMAIL}} so that we can check and remove it.

## Report a job
If you see a listing on {{SITE_NAME}} that looks wrong, expired or suspicious, please write to {{EMAIL}} with the job link and what concerns you. We review reports promptly and remove anything that fails our checks.

## Our limits
Our review reduces risk, but it cannot remove it completely. Employers can change their practices after a job is published. Please apply your own checks and trust your instincts. Read our [Disclaimer]({{SITE_URL}}/disclaimer) for more.`,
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
