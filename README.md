# Samira's portfolio

A personal portfolio built with HTML, CSS, and JavaScript. There is no framework, package installation, or build step. The copy is based on the CV supplied for this update; the work examples cover the jewellery venture, FB Pro Clean Ltd, Warehouse Tracker, and this portfolio. The artwork is made with CSS, rather than invented client screenshots.

## Preview on your laptop

Open `index.html` in a browser. For a local web preview, you can also run `python -m http.server 4173` from this folder, then open `http://localhost:4173`.

## Publish to your existing GitHub Pages site

1. Sign in to GitHub and open **samoura070/Portfolio**.
2. Save a backup first using **Code → Download ZIP**.
3. Choose **Add file → Upload files**. Upload the **contents** of this folder to the repository root: `index.html`, `style.css`, `script.js`, `favicon.svg`, and the `assets` folder. Do not put them inside an extra `samira-portfolio` folder.
4. Commit the files to the branch currently used by GitHub Pages. For a site published from a branch, you can check it in **Settings → Pages**.
5. Wait for the Pages deployment to finish, then visit `https://samoura070.github.io/Portfolio/` and refresh.

The old `mediaQuery.css`, `profile.svg`, `languages.svg`, and `resume.pdf` are not used by this redesign. They do not need to be removed to publish the new site. Both CV buttons download the supplied PDF at `assets/Samira-Ouarssas-CV.pdf`.

The GitHub repository itself has not been changed by preparing these files. Its project link will show the old version until you publish the update.

## A few easy edits

- Text and links: `index.html`.
- Colours, fonts, spacing, and responsive layouts: `style.css`. The colour variables are at the top.
- Mobile menu, scrolling topics, journey animation, copy-email button, active navigation, and copyright year: `script.js`.
- CV: replace the file in `assets`, keeping its name or updating both download links.

The page uses locally hosted Manrope for headings and Inter for body text. The font files and their OFL licenses are in `assets/fonts`; include that folder when publishing. No external font service is used at runtime. Mobile navigation, project stories, keyboard focus, reduced-motion preferences, and a basic print layout are supported. Email and phone links open the visitor's own apps; there is no form or backend.

The hero follows the supplied screenshot: left-aligned Georgia serif type, warm light text, an italic champagne final line, and a deep plum background with fine curved folds drawn in CSS. Its Explore button is champagne with dark plum text and retains the subtle lift and darker hover. The CV download is a light underlined link. The role message and champagne star appear below the actions. The contact navigation link has purple text and border without a fill. The phone menu opens as a full-width dropdown below the header, with vertically spaced links and an explicit Close label. Escape, choosing a link, or clicking outside closes it. Reduced motion disables the button lift. Menu links change colour on hover without an underline.

The design uses warm cream `#F8F6F1`, warm white `#FFFDF9`, black body text `#000000`, deep plum `#542D46` and `#412237`, and champagne `#DFC4A5`. Outside the hero, major headings pair plum first lines with champagne second lines, and smaller headings stay plum. The logo's “o,” brand subtitle, language label, project numbers, skill rules, and timeline dates repeat the champagne accent. Labels and the brand subtitle have no background. The About signature retains its tilted italic treatment. Navigation spans the full width and stays at the top while scrolling. The closing contact section keeps its purple background, light text, and champagne star. The portfolio preview retains the angled miniature page and champagne detail.

Five coordinated illustrative photographs are used for the biography, jewellery project, and three individual skill cards. They were generated with the built-in image_gen tool; the unused hero, contact, journey, and wide skills photographs remain in the assets folder. Images load lazily, with fixed dimensions, and are encoded as WebP for the website. They do not depict Samira, her clients, her actual products, or her employer. The existing wording and JavaScript interactions are retained.

The opening's minimum height accounts for the navigation and compact topic row so their combined height fills the first viewport. Short screens can grow naturally to keep the text readable. The topic strip has no card backgrounds or extra bottom padding; it has no background, keeps both horizontal divider lines on phones, and retains slow scrolling without a play/pause button. Hovering or focusing the strip pauses its motion. The space before About is reduced to avoid a large empty gap.

Image assets and the full prompts are in `assets/images/`. See [IMAGE-PROMPTS.md](assets/images/IMAGE-PROMPTS.md) for the final prompt set and production method. Include the whole `assets` folder when publishing.

Work is presented in numbered panels: the e-commerce label, business overview, then the story; the web development label, then the portfolio preview and description. On phones, the portfolio title appears before its image and description. Skills use three consistent panels. The topic row retains its slow phone animation without a separate control. With JavaScript disabled or reduced motion enabled, the topics remain available in a manually scrollable row.

The experience line begins when the area between the degree and the earliest email role enters the middle of the viewport. It moves from the degree upwards to the current role: each milestone fills as the line reaches it, and the previous circle becomes hollow again. Leaving the experience section resets the line, so returning to that area starts it again. There is no replay button. Reduced motion uses a static current-role marker. The decorative circular contact arrow has also been removed.

Contact and experience details follow the supplied CV. Its LinkedIn address is `linkedin.com/in/samiraouarssas`, which differs from the address on the old portfolio. Please confirm the CV's address is the one you want to publish. The CV's current-role dates and right-to-work statement have been retained as supplied.

Design reference: the light theme of [UI UX Pro Max](https://www.uupm.cc/), using colours from the published portfolio. Font sources: [Manrope](https://fonts.google.com/specimen/Manrope) and [Inter](https://fonts.google.com/specimen/Inter) from Google Fonts. Reference photos and third-party artwork have not been included in the portfolio.



Section labels use larger Georgia type and numbers without leading zeroes. The About headline is entirely plum. Biography, commerce, and skill-card photos sit inside purple frames with a slight angle, matching the web project preview.


The skills section has an individual image for Web development, E-commerce, and Email operations instead of a wide banner. Each card keeps the purple photo frame. The contact phone number is removed; GitHub and LinkedIn remain. Email, GitHub, and LinkedIn turn champagne on hover without underlines.



The Journey introduction no longer has a photograph. Header links use champagne for the section currently being read and return to purple when another section becomes current. Sections without a matching menu link clear the active highlight. The contact link also turns champagne on hover while keeping its purple border and transparent background.



The hero now uses the same primary plum #542D46 as the image frames and headings. The former dark gradient and dark fold overlay are removed; the fine curves and subtle lighter folds remain.


On phones, What I bring is a one-card slider with previous/next arrows, swipe navigation, and three dots. The current dot is solid purple and the others hollow. It advances every two seconds while visible, pauses during interaction or when the tab is hidden, and honours reduced motion. Desktop keeps all three columns. Without JavaScript and when printing, all skills remain available.


Development projects are grouped within Work, following the e-commerce experience. FB Pro Clean Ltd links to https://fbprocleanltd.co.uk/; Warehouse Tracker links to https://github.com/samoura070/warehouse-tracker. Both use the supplied screenshots, shown in full inside consistent purple previews, with full-size screenshot links. The existing portfolio remains the third development example. The original warehouse-tracker.png.png image is retained; the page references a copy named warehouse-tracker.png. Project descriptions avoid claims about commercial results or employer use.


