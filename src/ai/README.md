# Ask AYMS

The current assistant is a static, source-grounded project guide implemented in `AIAssistant.tsx`.

It can:

- route visitors to material, service, service-area, cost, warranty-question, payment-question, and estimate pages;
- answer a limited set of common planning questions using content already published on this website;
- expose clear phone, email, and estimate-request next steps;
- operate without a third-party AI, CRM, scheduler, or telephony service.

It does not claim to create a bid, submit a lead, book an appointment, verify code compliance, quote warranty terms, or connect to a voice receptionist. Those capabilities require an owner-approved service and credentials. Do not add success language for any external integration until a real endpoint is configured and an end-to-end test confirms delivery.

The estimate form follows the same rule. If `VITE_LEAD_ENDPOINT` is configured, it posts JSON and reports success only after an HTTP success response. Without that endpoint, it opens a prefilled email draft and tells the visitor that they must send it themselves.
