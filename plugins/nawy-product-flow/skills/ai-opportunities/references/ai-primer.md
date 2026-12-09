# AI for PMs, in plain words

| Concept | In two lines | Nawy example | Cost driver | Don't use when |
|---|---|---|---|---|
| LLM (large language model) | Reads and writes text. Good at summarizing, extracting fields, rewriting, classifying. | Pull price, delivery date and down payment out of a developer's WhatsApp message | tokens in + out per call | the answer must be exact math or a lookup a SQL query can do |
| Vision model | An LLM that also reads images and PDFs. | Classify brochure pages: floor plan, render, masterplan, info | image size (tiles) + output tokens | a simple file-type or size rule would do |
| Tokens | The unit you pay for: ~4 characters of English, fewer of Arabic per token. | A 1-page brochure text ≈ 800 tokens | input is cheaper than output | — |
| Embeddings | Turn text or images into numbers so "similar meaning" can be searched. | "Search floor plans like this one" | one-time per item, very cheap | exact filters (price < X) are enough |
| Vector database | Stores embeddings and finds the nearest ones fast. | Qdrant for media libraries | storage + queries | under a few thousand items: plain search is fine |
| RAG (retrieval-augmented generation) | Find the right documents first, then let the LLM answer from them only. | A chatbot answering from a project's brochures | retrieval + one LLM call | the data changes every minute and must be exact |
| Agent | An LLM that decides which tools to call, in a loop, until done. | Ingest a brochure end to end: classify, extract, link, flag | many calls per task: watch it | a fixed pipeline of 3 steps works (cheaper, predictable) |
| Fine-tuning | Training a model further on your examples. | Rarely needed at Nawy's scale | training + hosting | good prompts with 5 examples already work |
| Prompt caching / batch | Discounts for repeated instructions or for waiting hours for results. | Nightly re-classification | cuts cost 50–90% | the user is waiting for the answer |
| Hallucination | A confident wrong answer. | An invented delivery date | — | there's no human check or source link for risky fields |

Rules of thumb:
- Start with the cheapest model that passes a 50-item test; move up only where it fails.
- Keep a human check on anything that changes prices, availability or what buyers see.
- Measure: % correct on a labelled sample, cost per item, time saved per item.
