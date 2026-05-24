export const mockData = {
    url: "https://auditium.io",
    overallScore: 84,
    summary: "This audit shows high overall compliance, with particularly strong performance in security and SEO. However, accessibility and privacy require immediate attention to meet industry standards.",
    timestamp: "2024-03-30T19:12:55+05:30",
    modules: {
        accessibility: {
            score: 88,
            findings: [
                {
                    severity: "warning",
                    title: "Missing alt text on images",
                    detail: "Several decorative images lack alt text, which is required for screen reader compatibility."
                },
                {
                    severity: "info",
                    title: "Color contrast optimization",
                    detail: "While compliant, some button text could benefit from higher contrast ratios for better readability."
                }
            ]
        },
        security: {
            score: 98,
            findings: [
                {
                    severity: "info",
                    title: "CSP Header correctly configured",
                    detail: "The Content-Security-Policy header is active and properly restricts unauthorized script execution."
                }
            ]
        },
        privacy: {
            score: 85,
            findings: [
                {
                    severity: "critical",
                    title: "Unconsented tracking scripts",
                    detail: "Third-party analytics scripts are firing before the user has interacted with the cookie consent banner."
                },
                {
                    severity: "warning",
                    title: "Privacy policy expiration",
                    detail: "Your privacy policy was last updated over 12 months ago. A review is recommended."
                }
            ]
        },
        governance: {
            score: 92,
            findings: [
                {
                    severity: "info",
                    title: "Brand compliance verified",
                    detail: "All primary landing pages adhere to the established corporate color palette and typography."
                }
            ]
        },
        performance: {
            score: 94,
            findings: [
                {
                    severity: "info",
                    title: "Optimized HTML structure",
                    detail: "The DOM structure is lean and follows W3C semantic standards, ensuring fast parsing by browsers."
                }
            ]
        },
        iso27001: {
            score: 70,
            findings: [
                {
                    severity: "warning",
                    title: "Incomplete access logs",
                    detail: "User access logs do not currently capture the full required metadata for ISO 27001 compliance."
                }
            ]
        },
        seo: {
            score: 76,
            findings: [
                {
                    severity: "warning",
                    title: "Missing meta descriptions",
                    detail: "Several internal blog pages are missing meta descriptions, which may impact search result CTR."
                },
                {
                    severity: "info",
                    title: "Sitemap accessibility",
                    detail: "The XML sitemap is correctly linked in robots.txt and accessible to search engine crawlers."
                }
            ]
        }
    }
};
