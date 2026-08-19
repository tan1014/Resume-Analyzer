# DECISIONS.md

## 1. Why this approach?

I chose React with CSS because I wanted a component-based structure while keeping the implementation lightweight. The product concept is based on my existing ATS Resume Analyzer, which analyzes resumes against job descriptions, identifies missing keywords, and supports AI-powered resume generation.

For the homepage, I focused on one clear user journey: understand the value → see the product → understand the workflow → take action. I used a dashboard preview instead of fake testimonials or user statistics so the product is demonstrated rather than exaggerated.

## 2. One trade-off

Under the challenge time limit, I prioritized the landing-page experience, responsive layout, and product visualization instead of implementing authentication and a complete browser-based upload flow. The CTA is intentionally ready to be connected to the existing analyzer rather than pretending the web flow is already integrated.

With a full week, I would connect the CTA to a real upload/API flow, add persistent analysis history, improve accessibility testing, add automated UI tests, and connect the existing resume-generation workflow.

## 3. AI usage

I used AI assistance to brainstorm the information hierarchy, UI structure, and implementation details. I personally reviewed and modified the generated code, checked the product claims against my existing project, and designed the page so it does not rely on fabricated testimonials, user counts, or company logos. I also tested the layout for desktop and mobile breakpoints and verified the interactive elements.