# Content Sourcing & Paraphrasing

This repository incorporates marketing and informational content derived from the live Coastline Spray Foam website and related reference materials. All imported ideas have been **paraphrased** to avoid verbatim duplication while preserving factual meaning and user intent.

## Principles
1. Accuracy: Retain the true service scope, benefits, and process descriptions.
2. Originality: Rewrite sentences—alter structure, wording, and order while keeping meaning intact.
3. Brevity First: Favor concise benefit statements (< ~30 words) for scannability.
4. SEO Ethics: No keyword stuffing; natural language optimized for clarity and search intent.
5. Traceability: Each structured collection entry (service, benefit, FAQ, testimonial) has a clear origin category.

## Collections Involved
- `services`: Core and newly added service offerings (residential, commercial, emergency, attic, crawl-space, etc.). Descriptions are concise value propositions.
- `benefits`: Advantage statements (comfort, moisture control, efficiency, durability, air quality, etc.).
- `faqs`: Common homeowner questions about spray foam and insulation best practices.
- `testimonials`: Real or placeholder testimonial structure. Only publish authentic testimonials in production.

## Workflow for Adding New Content
1. Gather reference notes (do not paste full original paragraphs into repo).
2. Draft paraphrased version directly into the appropriate collection file.
3. Ensure tone: professional, accessible, benefit-led.
4. Run smoke script (or add a new assertion if critical mass of content required).
5. Validate structured data output if new schema types referenced.

## Paraphrasing Techniques Used
- Synonym substitution with meaning check.
- Sentence segmentation (splitting or merging original sentences).
- Reordering benefit emphasis.
- Converting passive to active voice.
- Simplifying technical jargon where not essential.

## Testimonials Guidance
- Placeholders should never reach production. Replace `sample-*.json` with verified customer feedback (retain rating scale 1–5).
- When adding real testimonials, include optional `location` and ensure any star rating given matches the quoted sentiment.

## Ethical & Legal Notes
- Avoid claiming performance improvements (e.g., specific percentage energy savings) without verifiable data sources.
- Do not introduce endorsements or certifications unless documented.

## Future Enhancements
- Add frontmatter field for `source` (URL or internal note) for auditability (not published in UI or schema).
- Implement a smoke test check ensuring a minimum number of published blog posts / benefits for deployment readiness.

## Review Checklist
Before committing new content:
- [ ] No verbatim sentences from source material
- [ ] Spelling / grammar pass
- [ ] Consistent capitalization (e.g., Spray Foam vs spray foam—pick one style)
- [ ] Tags or categories (if blog) assigned for internal linking

## Updating Existing Content
Treat improvements as additive semantic refinements—avoid churn unless clarity or accuracy improves. Document significant rewrites in PR description.
