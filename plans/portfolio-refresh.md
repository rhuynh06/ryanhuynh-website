# Refresh Ryan's portfolio

Give IBM room for specific contributions, refresh the bio and favicon, make the skills panel usable, and show 13 projects with current previews.

## Local implementation

P1 through P5 are implemented together in the working tree. The labels below identify review areas. No PRs were opened and nothing was deployed. Review the school notes, experience rows, skills panel and project interactions before merging.

Lint, TypeScript and the Vite production build passed. The live site referenced the previous tracked bundle names, so the build refreshed `docs/`. Local Chrome checks covered both themes at 390 and 1440 pixels, all 13 project dialogs, focus restoration, and birthday boundaries in Pacific and UTC browser time zones. External fonts were blocked during local tests.

All 13 WebP previews totaled 1,335,102 bytes in Chrome. The previous nine PNGs totaled 4,398,349 bytes. Three cold loads of each build showed zero initial layout shift during the sample. Project previews now load on demand.

The six supplied replacement screenshots and three new local captures accompany the Intern Housing screenshot. Fitness Surfers, Note Ninjas, and AwakenChat retain their existing artwork. Devpost returned 403 for both hackathons. AwakenChat's demo and the Search Engine and Minesweeper source links returned 404, so those three links are omitted.

| PR | Base | Files in scope |
| --- | --- | --- |
| P1 About and identity | main | src/App.tsx, SchoolHistory.tsx, ContactPanel.tsx, src/App.css, public/fav/, index.html |
| P2 Experience | main | src/components/ExperienceCard.tsx, src/data/experiences.ts, src/App.css |
| P3 Skills | main | src/components/SkillsModal.tsx, src/data/skills.ts, public/tech/ |
| P4 Screenshots and descriptions | main | public/projects/, src/data/projects.ts |
| P5 New projects | P4 | src/data/projects.ts, src/components/ProjectCard.tsx, src/components/ProjectCardModal.tsx, public/projects/ |

## Checks for every PR

Before editing, capture the main baseline with the same browser, viewport, cache setting and preview server used for the candidate. For P5 also record P4 to isolate the change. Use three cold loads and compare medians. Budgets below are proposed failure thresholds, not measured results.

Run npm run lint and npm run build in a disposable checkout. Vite empties docs on build. Preview that build with npm run preview. Keep the plan outside docs. Confirm the Pages source before publishing because static.yml uploads the repo root while Vite writes docs. Regenerate tracked output only through the confirmed publishing process.

Run each unit check with a focused assertion against the data or rendered DOM. Attach results, browser measurements and before/after screenshots at 390 and 1440 pixels in both themes. Resolve failures before landing.

## P1. Introduce Ryan through recent work

- [x] Keep all five icons in public/fav/ and use 01-pixel-rh.png as the favicon.
- [x] Align the hero typing text with the bio. Link "reach out" to the existing contact panel.
- [x] Make the three school phrases subtly underlined inline buttons. Show the corresponding note on hover or focus. Let a click or tap pin or dismiss it. Keep the note open while hovered. Close on Escape or outside tap. Use the shared styles in App.css.

### About Me draft

> Hey, I'm Ryan! I study computer science at UC Irvine, specialize in Intelligent Systems, and graduate in June 2027. I started coding in **middle school**, kept building in **high school**, and took on bigger projects at **UCI**.
>
> Lately I've been building a search engine that explains how it ranks results, training agents to find diamonds in unfamiliar Minecraft caves, and writing a Minesweeper solver. I'm also working on a housing platform for interns.
>
> At IBM, I built tools that let AI assistants move files on mainframes. I'm especially interested in how AI agents can use the Model Context Protocol (MCP) to handle repetitive tasks for developers. I mostly work with TypeScript, Python, and React. I'm still learning PyTorch and Playwright and sharpening my data analysis skills with pandas.
>
> I'm a former triathlete and also competed in water polo, wrestling, and swimming. These days, I recharge by spending time with family, getting outside, and exploring new places. If you're building something interesting or just want to talk tech, reach out!

### School notes

- **Middle school**. I tinkered with Roblox and worked through Codecademy lessons.
- **High school**. I took programming classes and put what I learned to work in small projects.
- **UCI**. I built web apps for real-time chat and recipe sharing, explored reinforcement learning with teammates, and interned on IBM's Zowe Explorer team.

### Verification

- [ ] Unit check. Verify the favicon decodes, each trigger exposes its own note to assistive technology and only one note opens at a time.
- [ ] Live check. Inspect the icon at 16 and 32 pixels. Hover, tab to and tap each phrase. Check dismissal, visible focus, contact navigation and mobile text wrapping without clipping or horizontal scrolling. Get Ryan's review.
- [x] Performance. Compare the favicon response size in DevTools Network. Fail above main plus 20 KiB.

## P2. Make experience readable without flipping cards

- [ ] Start on main with the P2 files. Confirm IBM wording before publishing any internal details.
- [x] Replace the fixed 320 by 224 pixel flip cards with full-width, auto-height rows. Keep company, title and dates visible. Put the logo beside the text on desktop and stack on mobile. Show IBM bullets directly. Keep the shorter roles as paragraphs. Preserve shared project flip styles.
- [x] Use the draft below. Link the tool count to IBM's product documentation. Verify the link before publishing. Keep the internal program name out of public copy.
- [x] Keep the two hackathon names visible so readers can distinguish those projects from shipped product work.

### IBM experience draft

**IBM · Software Engineering Intern**

Zowe Explorer team · June to September 2026

- Shipped [11 MCP tools](https://ibm.github.io/zopeneditor-about/Docs/mcp_tools) in IBM Z Open Editor so AI assistants can upload and download mainframe datasets and files in bulk. Transfers support binary files, live progress for each item, retries for failed items and cancellation.
- Delivered the tools and product documentation through 13 merged pull requests. Wrote TestRail cases for all 11 tools.
- Automated parent and child issue linking and story point totals across 2,000+ GitHub issues. Flagged missing and conflicting links and built an executive dashboard for milestones, risks and progress.
- **Bobathon · Bob Search.** Led a team of three developers building a web app to search IBM Bob conversations outside the IDE. Combined keyword ranking, fuzzy matching and recency scoring in a separate index that refreshed in the background.
- **WatsonX Challenge · IBM Knowledge Assistant.** Worked on a seven-person team to build an assistant that ranked recommendations across GitHub, Box and expert activity. Contributed to the knowledge graph, skill routing and response format.

### Verification

- [x] Unit check. Assert every role renders once with dates and visible details before interaction.
- [ ] Live check. Read every IBM bullet at 200% zoom and on mobile without clipping or nested scrolling. Confirm project cards still flip. Get Ryan's review.
- [x] Performance. Record layout shift in DevTools Performance during load. Fail if CLS increases by more than 0.02 over main.

## P3. Keep the pixel artwork and make the controls real

- [x] Use 04-pixel-avatar.png beside the username in the skills modal.
- [x] Confirm the three SVGs exist in public/tech and JDBC is absent from the skills list.
- [x] In src/data/skills.ts map MCP to `/tech/mcp.svg`, Zowe Explorer to `/tech/zowe.svg` and Apache Tomcat to `/tech/tomcat.svg`. Leave JDBC removed.
- [x] Preserve main.png. Cover the printed level with a matching opaque patch and render the full level label as accessible pixel-font text. Anchor it to the artwork using relative coordinates.
- [x] Calculate the level when Skills opens using the calendar date in America/Los_Angeles. April 7, 2026 starts Level 20. Use `20 + (year - 2026) - (beforeApril7 ? 1 : 0)`. Compare month and day so leap years do not shift the birthday. Refresh at Pacific midnight if the panel stays open. No annual edit or rebuild is needed.
- [ ] Reproduce wheel behavior over the list, blank panel space and painted track first. The current 1152 by 768 dialog hides the native scrollbar. Fit the artwork to the viewport. Use a readable stacked layout on narrow screens.
- [x] Cover the painted track and expose the native scrollbar on a focusable panel. Keep wheel, trackpad, touch and keyboard scrolling local to the panel. Avoid global wheel handlers. Give the dialog an accessible title.
- [x] Unit check. Assert all three icons decode without fallback. Simulate April 6 at 11:59 PM and April 7 at midnight Pacific. Expect 19 then 20 in 2026, 20 then 21 in 2027 and 21 then 22 in 2028. Repeat with a browser set to UTC.
- [ ] Live check. Open Skills, verify no trace of 19, scroll to the last skill and back, drag the thumb where supported and use Page Down. The page stays still. Escape closes the dialog and restores focus. Get Ryan's review.
- [x] Performance. Compare the DevTools Network total for the three icons against their main fallback requests. Fail above main plus 100 KiB.

## P4. Refresh existing project previews and descriptions

- [ ] Start on main with the P4 files. Compare all nine previews with their current apps. Record each source revision or demo URL and retain accurate images.
- [ ] Check Task Manager, Pokédex, Fitness Surfers, Note Ninjas, MNIST AI Digit Predictor, LevelNotes, My2048, YummiBook and AwakenChat. Capture changed screens with representative sample data. Exclude credentials and private conversations. Flag inaccessible demos for replacement captures.
- [x] Rewrite both descriptions for each of the nine projects. Use one sentence in `desc` to explain what someone can do. In `longDesc`, describe a concrete workflow, how it works and Ryan's contribution. Verify features and technologies against the current app and source. Flag any claims that cannot be checked.
- [x] Match the card crop and preserve readable details in the modal. Keep existing filenames where practical.
- [x] Unit check. Assert all nine image paths match filename case and decode.
- [ ] Live check. Compare each card and open modal with the corresponding app. Check that both descriptions match the screenshot and current behavior. Reject clipped focal content or stale UI.
- [x] Performance. Compare summed project image bytes in DevTools Network after visiting every card. Fail above 110% of main.

## P5. Add four project entries

- [ ] Verify roles, collaborators, stack and public links against the sibling repositories. Keep private links out.
- [x] Apply P4's `desc` and `longDesc` format to all four additions. Distinguish the team's work from Ryan's contribution. Describe Intern Housing as work in progress and label planned features clearly.
- [x] Show Search Engine with a ranked query and score breakdown. Show Learning to Mine with the team's cave experiment. Show Minesweeper with a board in play and explain the Python solver separately.
- [x] Use the supplied `public/projects/intern-housing.webp` for Intern Housing. Keep an In progress badge and a one-line description of short-term housing for interns. Hide absent demo and repository links on both cards and modals. Never use dummy URLs.
- [x] Unit check. Assert 13 unique entries, valid preview paths and no empty actions. Check a project with both links, one with only source and one with neither.
- [ ] Live check. Open all four entries by keyboard and pointer. Verify all four previews, working public destinations and the visible In progress badge. Close each modal and check focus returns. Get Ryan's review.
- [x] Performance. Compare initial project image transfer in DevTools Network before scrolling. Fail above main plus 150 KiB. Lazy-load below-fold previews if needed.
