---
title: "Credit control inside Tally: risky bills blocked until the owner says yes on WhatsApp"
client: "A technology distributor billing dealers through Tally"
sector: "Distribution"
function: "Finance"
industry: distribution
summary: "Dealers kept getting billed while their old dues were overdue or past their credit limit, and the money tied up in those bills was the company's working capital. Billing in Tally now checks every dealer's limit and overdue days first. Risky bills stop and go to the owner on WhatsApp, who approves or rejects with a yes or no."
challenge: "Sales teams billed dealers who were over their credit limit or long overdue, because nothing in the billing flow stopped them. By the time finance saw it, the stock had left and the working capital was gone."
approach: "Put the credit check where the bill is made. Each bill is checked against the dealer's limit and overdue days; anything risky is held and sent to the owner on WhatsApp for a one-word decision."
result: "No high-risk bill goes out without the owner's explicit approval, every decision is logged, and approving one takes a single reply on WhatsApp."
published: 2026-12-03
services: ["ai-automation"]
principles: ["standard-vs-exceptions", "removes-steps"]
status: "Live"
order: 4
metrics:
  - value: "0"
    label: "high-risk bills raised without the owner's approval"
  - value: "1 reply"
    label: "yes or no on WhatsApp to approve or reject"
  - value: "Every bill"
    label: "checked against credit limit and overdue days"
tags: ["Tally", "credit control", "working capital", "WhatsApp", "approvals", "distribution", "receivables"]
systems: ["Tally", "WhatsApp"]
withPeople: "The owner decides every high-risk bill. Finance sets the credit limits and the overdue thresholds; routine bills go through untouched."
faqs: [{"q": "Can Tally block billing for a dealer over their credit limit?", "a": "Yes. The check runs when the bill is raised: the dealer's outstanding, limit and oldest overdue invoice are checked first, and bills that break a rule are held for approval."}, {"q": "How does approval on WhatsApp work?", "a": "The owner gets the dealer, the bill amount, the outstanding balance and how overdue it is, and replies yes or no. A yes releases the bill, a no stops it, and every decision is logged."}]
---

## The challenge

A distributor lives on credit. Dealers take stock now and pay in 30 or 45 days, and the gap is funded by the distributor's own working capital. That works only while dealers pay on time and stay inside their limits.

Here, nothing in the billing flow enforced either. Credit limits existed on paper, and overdue reports went round, but the bill itself was raised in Tally by whoever was at the desk. A salesperson keen to close the month could bill a dealer who was already well past their limit or months overdue. Finance usually found out afterwards, when the stock had left the warehouse and the money was already out.

## What we did

- **The check sits at the bill.** When a bill is raised in Tally, the dealer's outstanding balance, credit limit and oldest overdue invoice are checked first.
- **Clear rules, written down.** Bills inside the limit with nothing badly overdue go through as normal. Bills that breach the limit or the overdue threshold are marked high-risk and held.
- **Approval on WhatsApp.** Each held bill is sent to the owner on WhatsApp with the dealer, the bill amount, what is outstanding and how overdue it is. The owner replies yes or no. A yes releases the bill; a no stops it, and the sales team is told.
- **A record of every decision.** Each approval and rejection is logged with who decided and when, so exceptions can be reviewed later.

## The result

No high-risk bill now goes out without the owner's explicit approval. The working capital that used to drift into overdue accounts stays under control, and the decision takes seconds: one reply on a phone, without logging into anything.

Routine billing is not slowed down. Only the bills that break a rule wait for a person, and they arrive with everything needed to decide.

## Why it worked

The rule was never the problem; everyone agreed dealers should not be billed past their limit. The problem was that the rule lived in a report and the decision lived at the billing desk. Moving the check into the bill, and the exception to the owner's phone, made the rule hold without adding a meeting or a new system.
