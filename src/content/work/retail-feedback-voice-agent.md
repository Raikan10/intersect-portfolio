---
title: "Every customer called back after purchase: a feedback voice agent for a 130-store retail chain"
client: "A multi-brand electronics retail chain, 130+ stores"
sector: "Retail"
function: "Customer"
industry: retail
summary: "The chain wanted to hear from every customer after a purchase and fix problems before customers walked away. An off-the-shelf calling service reached under 1% of them. We built our own voice agent that calls in the customer's language, listens until they finish, and sends every complaint to the store with closure tracked."
challenge: "Feedback calls were done by hand or by a generic calling service. Few customers were reached, the bot cut people off mid-sentence, and complaints mailed to stores were rarely closed."
approach: "A voice agent built for the chain's customers and languages, tied to the billing system so every invoice triggers a call, with each negative routed to the store and tracked until it is resolved."
result: "Every customer now gets a follow-up after purchase, unhappy customers are reached while the problem can still be fixed, and complaints are closed rather than just logged."
published: 2026-12-03
services: ["ai-automation"]
principles: ["standard-vs-exceptions", "messy-processes"]
status: "Live"
order: 6
metrics:
  - value: "Every invoice"
    label: "followed by a feedback call"
  - value: "< 1%"
    label: "of customers reached by the earlier off-the-shelf calling service"
  - value: "Every complaint"
    label: "routed to the store and tracked to closure"
tags: ["voice agent", "customer feedback", "retail", "retention", "multilingual", "Tamil", "Telugu"]
systems: ["Billing system", "Multilingual voice agent", "Store complaint tracking"]
withPeople: "Stores fix the problem and record what they did. The feedback team reviews closures store by store; things a store cannot fix, like pricing, go to head office."
faqs: [{"q": "Why do AI feedback calls fail?", "a": "Generic calling services miss the language, cut customers off before they finish, and stop at logging the answer. In this chain's first attempt, under 1% of customers were reached. The fix was an agent built for the customers and a loop that sends every complaint back to the store until it is closed."}]
---

## The challenge

The chain sells phones, laptops and electronics across more than 130 stores in South India. Customers who leave unhappy rarely say so; they just buy elsewhere next time. The chain wanted to ask every customer how the purchase went and fix what it heard.

It first tried a generic AI calling service. On roughly 8,000 invoices it reached under 1% of customers and produced about one usable piece of feedback. Customers did not pick up, and those who did were often cut off: the bot thanked them and hung up before they had finished speaking.

The bigger gap came after the call. Negative feedback was emailed to the store, but nobody could tell whether the store read it or fixed anything. The feedback team ended up phoning stores and calling customers again by hand.

## What we did

- **Our own voice agent.** Built for the chain's customers: it speaks their language, waits for them to finish, and asks short, specific questions about the visit, the staff and the product.
- **Tied to billing.** Every invoice triggers a follow-up, so no customer is skipped because a list was not updated.
- **Complaints go somewhere.** A negative response goes to the store that made the sale, with what the customer said. Store-side problems (service, staff attitude) are separated from things the store cannot fix (price, brand range), so each goes to the right person.
- **Closure is tracked.** Each complaint stays open until the store records what it did, and the feedback team sees which stores close their complaints and which do not.

## The result

Every customer now hears from the chain after buying, in their own language. Unhappy customers are found while there is still time to fix the problem, and complaints are closed rather than just noted. The feedback team no longer chases stores by phone, and leadership can see feedback and closures store by store.

## Why it worked

The first attempt failed on things a generic service could not see: the languages, the pace of the conversation, and what happens after the call. Building the agent around the chain's own customers fixed the first two. Wiring the result into the stores fixed the third, and that is where retention is won.
