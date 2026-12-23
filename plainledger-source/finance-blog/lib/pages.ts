import { site } from "./site";

type Info = { title: string; description: string; sections: [string, string][] };
const n = site.name;

/** Drafts that describe how this code behaves. Have a lawyer review the legal pages before launch. */
export const pages: Record<string, Info> = {
  about: { title: "About Us", description: `What ${n} is and how it works.`, sections: [
    ["What we do", `${n} publishes plain-English personal finance education and free calculators for readers in the United States.`],
    ["What we don't do", "We are not a bank, lender, broker or registered investment adviser. We do not give individual recommendations."],
  ] },
  contact: { title: "Contact Us", description: `Send ${n} a question or correction.`, sections: [
    ["Get in touch", "Use this form for questions and corrections. Please don't include account numbers, Social Security numbers or other sensitive details."],
  ] },
  "editorial-policy": { title: "Editorial Policy", description: "How we research, check and correct our content.", sections: [
    ["Sources", "We prefer primary sources such as the CFPB, FTC, IRS, Federal Reserve, Investor.gov and USA.gov, and link to them."],
    ["Accuracy", "Figures that change, such as tax limits and rates, are checked against the source before publication and dated. Examples that use assumed numbers say so."],
    ["Use of AI", "We may use AI tools to draft or edit content. Check claims against the linked sources. We do not invent authors, credentials, experiences or reviews."],
    ["Corrections", "Tell us about errors through the contact page. Material corrections update the article's date."],
    ["Advertising", "If we add advertising or affiliate links, we will disclose them on the pages where they appear."],
  ] },
  "privacy-policy": { title: "Privacy Policy", description: `How ${n} handles information.`, sections: [
    ["What you send us", "If you subscribe or use the contact form, the details you enter are passed to the email or form service we use so that we can respond."],
    ["Calculators", "Calculator entries stay in your browser and are not sent to us."],
    ["Server data", "Our hosting provider may log technical data such as IP address and browser type. Your IP address is also held briefly in memory to limit form abuse."],
    ["Cookies and analytics", "This site's code sets no advertising or analytics cookies. We will update this policy before adding any."],
    ["Your choices", "Contact us to ask what we hold about you or to have it deleted. You can unsubscribe from email at any time."],
  ] },
  terms: { title: "Terms and Conditions", description: `Terms for using ${n}.`, sections: [
    ["Use of the site", "Content is for personal, non-commercial information. Don't copy or republish it without permission, or try to disrupt the site."],
    ["No warranty", "We work to keep information accurate but cannot guarantee that it is complete or current. The site is provided as is, to the extent the law allows."],
    ["Outside links", "We are not responsible for the content or practices of other websites."],
    ["Changes", "We may update these terms. Continued use means you accept the current version."],
  ] },
  "financial-disclaimer": { title: "Financial Disclaimer", description: "Our content is education, not advice.", sections: [
    ["Education only", `Nothing on ${n} is financial, investment, tax or legal advice. Your situation may differ from any example.`],
    ["Risk", "Investing involves risk, including loss of principal. Past performance does not guarantee future results."],
    ["Get qualified help", "Before major decisions, consider speaking with a qualified, licensed professional."],
    ["Calculators", "Results depend on your inputs and simplifying assumptions. They are estimates, not offers or guarantees."],
  ] },
};
