# Copilot Instructions for Resume Generator Portfolio

## Project Overview
This is a personal portfolio/resume generator project focused on markdown-based documentation. The primary asset is `portfolio.md` containing comprehensive professional information structured as a markdown resume.

**Main Objective:**
Generate a modern, professional 2-page PDF resume from the data in `portfolio.md`.

**Resume Output Requirement:**
The main objective is to generate a modern, professional 2-page PDF resume from the data in `portfolio.md`. The PDF should be visually appealing, clean, well-organized, and leverage modern design principles (typography, spacing, sectioning) while preserving all key content and metrics.

## Architecture & Structure
- **Single-file approach**: The project follows a minimal, content-focused architecture
- **Markdown-first**: All portfolio data is maintained in structured markdown format
- **Static content**: No dynamic components or build processes required

## Key Files & Patterns
- **`portfolio.md`**: Central portfolio document containing all professional information
  - Structured sections: About, Skills, Experience, Projects, Education, Contact
  - Consistent formatting with headers, lists, tables, and links
  - App Store links included for mobile projects
  - Technology proficiency displayed in table format

## Content Editing Conventions
- **Section headers**: Use `##` for main sections, `###` for subsections
- **Contact links**: Always use full URLs with proper markdown link syntax
- **Project descriptions**: Start with `•` bullets for consistency
- **App Store links**: Format as `**[View on App Store](URL)**` in bold
- **Skills organization**: Group by categories (Core Technologies, Development Tools, DevOps)
- **Experience format**: Company | Role format in headers, bullet achievements below

## Maintenance Patterns
- **Content updates**: Modify `portfolio.md` directly for any profile changes
- **New projects**: Add to Featured Projects section following existing format structure
- **Skills updates**: Update both Technical Skills lists and Technology Proficiency table
- **Contact changes**: Update both Connect With Me section and Contact Information section

## AI Agent Guidelines

**Recursive Output Refinement:**
- Use recursive thinking and compare the generated output with the previous version.
- Do not create more than 2 files during this process: one for the new output and one for comparison.
- Reiterate and refine until the final, highest-quality document is achieved.

**Before running any prompt, always use #mcp_sequential-th_sequentialthinking and #promptBoost to ensure high-quality, well-structured outputs.**

## Content-Specific Rules
- **Experience dates**: Use format "Month Year – Month Year | Location"
- **Project metrics**: Include quantifiable achievements (percentages, user counts, ratings)
- **Technology stack**: Maintain proficiency percentages in realistic ranges
- **Professional summary**: Keep concise but comprehensive, highlighting mobile development expertise

---

This project prioritizes content quality and markdown presentation over complex technical infrastructure. Focus on maintaining professional clarity and consistent formatting when making updates.