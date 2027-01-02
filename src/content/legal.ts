import { FEE_TERMS, GAS_LEAK_NOTICE, HOURS, PARTS, SITE_NAME, WARRANTY } from "@/constants";
import type { LegalDocument } from "@/types";

// DRAFT (BACKLOG): plain-language templates written for the site. They must be reviewed by the owner or a lawyer
// before launch; nothing here is legal advice.

/** Legal lists read as one sentence: every clause but the last ends with a semicolon. */
const asClauses = (items: readonly string[]) => items.map((item, i) => `${item}${i < items.length - 1 ? ";" : "."}`);

export const PRIVACY_POLICY: LegalDocument = {
  title: "Privacy Policy",
  updated: "January 2, 2027",
  intro: `This policy explains what information ${SITE_NAME} collects when you visit our website, book a repair or contact us, how we use it, and the choices you have.`,
  sections: [
    {
      heading: "Information we collect",
      paragraphs: ["We only collect information that helps us schedule, carry out and follow up on your repair."],
      list: [
        "Booking requests: appliance type, name, phone number, optional email, ZIP code, optional street address, brand, preferred time, a description of the problem and any photos you attach.",
        "Feedback messages: topic, rating, name, phone or email, date of service, invoice number and your message.",
        "Calls and WhatsApp messages you send us, including any photos of the appliance or model sticker.",
        "Basic technical data your browser sends automatically, such as device type, pages visited and approximate location derived from your IP address.",
      ],
    },
    {
      heading: "How we use your information",
      paragraphs: ["We use your information to:"],
      list: [
        "confirm appointments, schedule your visit and prepare the right parts;",
        "give you a written quote, invoice and warranty for the work;",
        "answer questions, handle warranty claims and respond to feedback;",
        "keep our website secure and understand how it is used so we can improve it.",
      ],
    },
    {
      heading: "How we share information",
      paragraphs: [
        "We do not sell your personal information. We share it only with service providers who help us run the business (for example scheduling, messaging, hosting and payment tools), with parts suppliers or manufacturers when needed for a repair or warranty claim, and when the law requires it.",
        "Booking requests and feedback sent through this website, including attached photos, reach us through the Telegram messaging service and by email.",
      ],
    },
    {
      heading: "Cookies and analytics",
      paragraphs: [
        "Our website uses only the storage it needs to work. If we add analytics tools in the future, this section will list them and how to opt out.",
      ],
    },
    {
      heading: "How long we keep information",
      paragraphs: [
        "We keep job and invoice records for as long as needed to honor warranties and meet tax and accounting obligations. Messages that do not lead to a job are deleted when they are no longer needed.",
      ],
    },
    {
      heading: "Your choices",
      paragraphs: [
        "You can ask us to access, correct or delete the personal information we hold about you, or to stop contacting you. Depending on where you live, you may have additional rights under applicable law. We will not treat you differently for making a request.",
      ],
    },
    {
      heading: "Security",
      paragraphs: [
        "We use reasonable safeguards to protect your information. No method of transmission or storage is completely secure, so please do not send payment card details by message or chat.",
      ],
    },
    {
      heading: "Children",
      paragraphs: [
        "Our services are intended for adults. We do not knowingly collect information from children under 13.",
      ],
    },
    {
      heading: "Third-party links",
      paragraphs: [
        "Our website links to services such as WhatsApp and Google. Their own privacy policies apply when you use them.",
      ],
    },
    {
      heading: "Changes to this policy",
      paragraphs: ["If we change this policy, we will post the new version here and update the date at the top."],
    },
  ],
};

export const TERMS_OF_SERVICE: LegalDocument = {
  title: "Terms of Service",
  updated: "December 23, 2026",
  intro: `These terms apply when you use the ${SITE_NAME} website or book an in-home appliance repair with us. By booking a visit you agree to them.`,
  sections: [
    {
      heading: "Our services",
      paragraphs: [
        "We diagnose and repair residential kitchen and laundry appliances in Baltimore County, Maryland and nearby areas. Service availability depends on location, appliance type and parts availability.",
      ],
    },
    {
      heading: "Booking and appointments",
      paragraphs: [
        `Online appointment requests can be sent at any time; our business hours are ${HOURS.long}. A request is confirmed once we contact you with an arrival window. Same-day appointments are offered when our schedule allows and are not guaranteed.`,
        "Please let us know as early as possible if you need to reschedule or cancel.",
      ],
    },
    {
      heading: "Diagnosis, quotes and payment",
      paragraphs: [
        `${FEE_TERMS} The fee is never added on top of your repair quote.`,
        "We give you a written quote before any repair begins, and no work is done without your approval. Payment is due when the work is completed unless agreed otherwise in writing.",
      ],
    },
    {
      heading: "Parts",
      paragraphs: [
        `${PARTS.terms} ${PARTS.customerParts} We confirm the right part for your model before the repair. Parts that have to be ordered may require a second visit.`,
      ],
    },
    {
      heading: "Warranty",
      paragraphs: [
        `${WARRANTY.terms} ${WARRANTY.covers}`,
        `For a warranty request, contact us first with your invoice number. ${WARRANTY.response}`,
        "The warranty does not cover:",
      ],
      list: asClauses(WARRANTY.exclusions),
    },
    {
      heading: "Your responsibilities",
      paragraphs: [
        `Please give us safe access to the appliance, its power, gas and water connections, and let us know about any known hazards. We may decline or stop work that we consider unsafe. ${GAS_LEAK_NOTICE}`,
      ],
    },
    {
      heading: "Limitation of liability",
      paragraphs: [
        "To the extent permitted by law, our liability for any claim related to a repair is limited to the amount you paid for that repair. We are not responsible for indirect losses such as spoiled food or lost use of the appliance, except where the law does not allow this limitation.",
      ],
    },
    {
      heading: "Website use",
      paragraphs: [
        "Content on this website, including guides, photos and prices mentioned in articles, is for general information. Brand names and logos belong to their owners and are used only to identify the appliances we service.",
      ],
    },
    {
      heading: "Governing law",
      paragraphs: ["These terms are governed by the laws of the State of Maryland."],
    },
    {
      heading: "Changes to these terms",
      paragraphs: [
        "We may update these terms. The version posted here, with the date at the top, applies to new bookings.",
      ],
    },
  ],
};
