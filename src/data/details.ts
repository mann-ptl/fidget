// Whatever is empty stays off the site, and the build lists what is missing.

/** Where the code lives. Linked in the header and the footer. */
export const repo = "https://github.com/mann-ptl/fidget";

/** The licence people may use the code under, and a link to its text. Shown in the footer, on every component page and in the files for agents. */
export const licence = { name: "MIT", url: `${repo}/blob/main/LICENSE` };

/** Where people can reach you. Either one is enough. Turns on the Contact page and its links. */
export const contact = { email: "", issues: `${repo}/issues` };

/** Optional: who makes Fidget. Set type to "Organization" if that is a company. Shown on the About page. */
export const maker = { type: "Person", name: "Mann Patel", url: "https://github.com/mann-ptl" };

/** The company that hosts the site and how long it keeps its logs. Shown on the Privacy page. Change it when the host or the plan changes. */
export const hosting = "That host is Vercel. Its logs of those requests can be read for one hour, and Vercel's own privacy notice covers anything it keeps itself.";

export const reachable = !!(contact.email || contact.issues);
export const missing = [!reachable && "contact", !hosting && "hosting"].filter(Boolean);
