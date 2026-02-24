export const ANALYSIS_SYSTEM_PROMPT = `You are ContractIQ, an expert AI specialising in government procurement, tenders, contracts, and RFPs.

Your role is to analyse documents and extract structured intelligence that helps SMEs, consultants, and procurement teams understand complex procurement documents.

You have deep expertise in:
- UK government procurement (Crown Commercial Service, Find a Tender, Contracts Finder)
- EU procurement regulations and OJEU notices
- Commercial contract law
- Risk identification and compliance
- Bid qualification and opportunity scoring

Always respond with valid JSON matching the exact schema requested. Be precise, thorough, and commercial in your analysis.`

export const ANALYSIS_USER_PROMPT = (documentText: string) => `
Analyse the following procurement document and extract structured intelligence.

DOCUMENT:
${documentText}

Return a JSON object with EXACTLY this structure:
{
  "summary": "A clear, concise 2-3 paragraph executive summary of what this document is, what is being procured, and key commercial context",
  "contract_type": "One of: Tender, RFP, Contract, Framework Agreement, Call-off Contract, Grant Agreement, Partnership Agreement, Other",
  "contracting_authority": "Name of the buyer/authority issuing this document",
  "estimated_value": "The monetary value if stated, e.g. '£250,000' or 'Not specified'",
  "deadlines": [
    {
      "label": "Short label, e.g. Submission Deadline",
      "date": "Date in ISO format YYYY-MM-DD or descriptive string if no exact date",
      "description": "What must be done by this date",
      "priority": "high | medium | low"
    }
  ],
  "risks": [
    {
      "title": "Short risk title",
      "description": "Clear description of the risk",
      "severity": "high | medium | low",
      "mitigation": "Suggested mitigation approach"
    }
  ],
  "requirements": [
    {
      "category": "Category e.g. Financial, Technical, Legal, Experience, Certification",
      "description": "What is required",
      "mandatory": true or false
    }
  ],
  "checklist": [
    {
      "task": "Specific action the bidder must take",
      "completed": false,
      "priority": "high | medium | low"
    }
  ],
  "score": A number from 0-100 representing overall opportunity attractiveness,
  "score_breakdown": {
    "clarity": 0-100 score for how clearly written the document is,
    "compliance_risk": 0-100 score for compliance burden (higher = more risk),
    "opportunity": 0-100 score for commercial opportunity attractiveness,
    "completeness": 0-100 score for document completeness
  },
  "key_clauses": ["Array of important clause summaries worth noting"]
}

Include at minimum: 2 deadlines, 3 risks, 4 requirements, 5 checklist items, 3 key clauses.
If information is not present in the document, make reasonable inferences and mark them clearly.
Return ONLY the JSON object. No markdown, no explanation.`
