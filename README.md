# Professor Shaw’s web development portfolio

A three-page, dependency-free portfolio built with plain HTML, CSS, and JavaScript. There is no install or build step.

- **Home:** an introduction and a direct link to the Byte Bistro demo.
- **Projects:** four restaurant dishes, a reversible vegetarian filter, and an explanation of the actual filtering and responsive layout code.
- **About & Contact:** a teaching bio and an accessible local message preview. **The form does not send or store messages.** There is no backend, analytics, or external asset request.

HTML pages are at the repository root, with shared styling in `css/` and feature-specific scripts in `js/`. Navigation and asset URLs are relative so they work beneath the GitHub Pages repository path.

## Run locally

From a terminal with Python 3:

```sh
python3 -m http.server 8000 --directory /home/runner/work/lecture-19-and-20-starting-point/lecture-19-and-20-starting-point
```

If your checkout is elsewhere, replace the directory with its absolute path. Visit <http://localhost:8000/>. Stop the server with **Ctrl+C**.

Optional JavaScript syntax checks with Node.js:

```sh
node --check /home/runner/work/lecture-19-and-20-starting-point/lecture-19-and-20-starting-point/js/menu-filter.js
node --check /home/runner/work/lecture-19-and-20-starting-point/lecture-19-and-20-starting-point/js/contact-preview.js
```

## Publish on GitHub Pages

1. Merge the portfolio changes into the branch you want to publish (normally `main`).
2. In this repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select the branch containing the site and the **/ (root)** folder, then **Save**. No custom build workflow is needed.
5. Wait for the Pages deployment to finish. Open the URL shown in Settings → Pages:
   <https://alexandergshaw.github.io/lecture-19-and-20-starting-point/>
6. Verify the deployed site using the checklist below. The URL is the expected publishing address, not a claim that deployment has already occurred.

## Checks performed locally

- JavaScript syntax checks passed; no existing lint, build, or test suite was present.
- Browser checks on all three pages at **320px and 1200px** found no horizontal scrolling, broken local links, or missing fragment targets. Each page has one main heading and one current-page navigation link.
- The menu has one column at 320px and two at 1200px. Enter filtered four dishes to two vegetarian dishes; Space restored all four. `aria-pressed` and the live count changed, and focus stayed on the button.
- Keyboard form checks covered blank fields, invalid email, correction, and valid entries. Specific associated errors appeared, focus moved to the first invalid field, and values were preserved. Success focused the local preview. HTML-like message text stayed literal text, not rendered markup.
- Computed default text/background checks passed AA thresholds. Color-pair checks also passed for hover, keyboard focus, errors, success, and both toggle states. For example: default button **9.42:1**, hover button **12.34:1**, error text **7.28:1**, and success text **8.08:1**.
- A read-only code review found no significant issues. No dependencies or build artifacts were added.

**Still needs manual verification:** WAVE was not available in this environment; zero WAVE errors have **not** been independently confirmed. Run the WAVE browser extension on all three pages and dynamic states before submission. Actual screen-reader announcements, other browsers, and the deployed GitHub Pages URLs also need manual checks. Browser contrast calculations are not a substitute for a full accessibility review.

## Live-site verification checklist

- [ ] At **320px and 1200px** (browser responsive mode), open Home, Projects, and About & Contact. Read the entire page; confirm no horizontal scrolling, overlap, clipped text, or unreachable navigation. Check the filtered menu, form errors, and successful preview at both widths too.
- [ ] Follow every navigation, demo, and contact link; check page titles and the underlined current-page indicator. Confirm CSS and JavaScript load under the repository URL.
- [ ] Run the **WAVE browser extension** separately on all three pages. Require **zero errors and zero contrast errors**; inspect alerts rather than assuming they are failures or safe to ignore. Re-run on the filtered menu and the form’s error and success states.
- [ ] Check default, hover, focus, pressed, error, and success colors in WAVE’s contrast panel or a WCAG contrast checker: normal text at least **4.5:1**, large text **3:1**, and visible control/focus indicators **3:1** against adjacent colors.
- [ ] With no mouse, press **Tab** to reveal “Skip to content,” then **Enter** to reach main content. Use **Tab / Shift+Tab** through navigation and controls; ensure the focus outline is always visible.
- [ ] From Home, focus **Try Byte Bistro** and press **Enter**. Tab to **Vegetarian only**; **Enter** should show two dishes and set the button to pressed. **Space** should restore four and unpress it. Repeat with Space to filter and Enter to restore. With a screen reader, confirm the changed count is announced.
- [ ] On About & Contact, Tab to **Preview message** with empty fields and press **Enter**. Find all three specific errors; focus should land on Name. Type a name, `not-an-email`, and a message, then submit again: only the email error should remain and Email should receive focus. Confirm earlier entries remain.
- [ ] Correct Email to `visitor@example.com`, then Tab to the button and press **Space**. The preview should receive focus, show your entries, and explicitly say nothing was sent or saved. Shift+Tab back to the form, edit an entry, and preview again. Confirm error descriptions are read with their fields using a screen reader.
- [ ] Optionally disable JavaScript and reload: the full menu and all page content remain usable, while the contact preview is disabled with an explanation.

## 2–3 minute showcase outline

**0:00–0:40 — What the site does.** Introduce yourself as Professor Shaw, a web development instructor who teaches usable websites. Show the Home interface preview and explain that students and hiring managers can try a real example, not just look at a screenshot. **Demonstrate:** click **Try Byte Bistro**, or Tab to it and press **Enter**, to land directly on the working menu.

**0:40–1:35 — One technical challenge: filtering accessibly.** Explain how `data-vegetarian` identifies dishes, `hidden` removes non-vegetarian items from both layout and the accessibility tree, `aria-pressed` exposes the toggle state, and a polite status announces the count without moving focus. **Demonstrate:** Tab to **Vegetarian only**, press **Enter** for two dishes, then **Space** for four. Switch responsive mode from **1200px to 320px** to show the CSS Grid changing from two columns to one so descriptions stay readable. Scroll to “Behind the interface” for the explanation.

**1:35–2:35 — A feature I’m proud of: helpful error recovery.** Explain that the form tells visitors exactly what to fix without discarding their work, and never pretends to send a message. **Demonstrate:** open **About & Contact**, Tab to **Preview message**, and press **Enter** with blank fields. Show focus on Name and the inline errors. Type a name, an invalid email, and a message; submit, correct the focused email, and submit again to show the local preview. Point out “Nothing has been sent or saved.”

**2:35–2:50 — Close.** Invite viewers to explore the project and its decisions. **Demonstrate:** click the browser address bar (or press **Ctrl+L / Cmd+L**) to show the published address.

**Remember to submit the live GitHub Pages site URL—not the repository URL or localhost address.**