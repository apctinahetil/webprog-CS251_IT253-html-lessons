Website Resource and AI Usage Documentation

Author: Martina Mae Trisha N. Hetil (BSCS, Asia Pacific College)
Live GitHub Pages: https://apctinahetil.github.io/webprog-CS251_IT253-html-lessons/introduction/
Repository: https://github.com/apctinahetil/webprog-CS251_IT253-html-lessons



PART 1: RESOURCES

Frameworks and Hosting

GitHub and GitHub Pages (https://github.com/, https://pages.github.com/)

Vue.js 3 (https://vuejs.org/), loaded from cdnjs and jsDelivr

Browser features: HTML5 Canvas, camera access (getUserMedia), and localStorage

AI Tools

Antigravity (AI Coding Assistant)
Refactored the site into a single unified Vue.js 3 application that manages window state (position, size, open, minimized, maximized, and layering), the taskbar, Start menu, desktop icons, image viewer, MS Paint, Media Player, Photo Booth, Cat Runner, and the portfolio sections.

Added resize handles to all windows, and made MS Paint resize without erasing drawings.

Moved the Photo Booth into an always-open vertical photo-strip window and built the photo-strip tools, with 7 strip designs and 4 camera filters.

Set up the Welcome window flow, the About Me layout, and the continuous scrollable portfolio with a header that updates as you scroll.

Built the Cat Runner game with controls that do not interfere with typing or scrolling.

Added the live camera in the Guestbook with a "Say cheese!" prompt and the option to remove a photo strip, plus the Credits tab and the cursor trail.
Claude (Anthropic)

Built the earlier site redesigns and the first Vue.js 3 version of the portfolio window.

Added the Welcome window, removed emojis from the header tabs, and removed the extra photo from Education.

Added the Projects photos with previews and an image viewer.

Centered the page text and the portfolio window, and merged Education with Course, Hobbies with Goals, and My Cats with Cat Runner.

Added the subtle TV-static lines effect and removed the blue title bars from the pictures.

Built the first Guestbook selfie camera and the Photo Booth window with a 4-photo strip.

Media and Graphics
Personal photos and project screenshots: original media by Martina Mae Trisha N. Hetil
Media Player song: Adrianne Lenker, "anything"
Desktop look: a retro computer interface recreated with CSS and emoji icons

Testing

Automated browser tests at desktop and phone sizes with no errors




PART 2: BREAKDOWN BY WEBSITE SECTION

Welcome Window: Claude made the first version with the "LET'S GO!" button. Antigravity set up the first-load flow that reveals the desktop.

About Me: Antigravity made the responsive layout. Claude centered the text.

Education and Hobbies: Claude merged Education with Course and Hobbies with Goals. Antigravity combined them into one section.

Projects: Claude added the project photos with previews and an image viewer.

My Cats and Cat Runner: Claude merged the game into My Cats. Antigravity built the game and its controls.

Photos: Claude removed the blue title bars. Antigravity added the image viewer to the unified app.

Guestbook: Claude built the first notes and selfie camera. Antigravity added the inline camera, the "Say cheese!" prompt, and the remove-photo controls.

Photo Booth: Claude built the first 4-photo strip window. Antigravity added the strip designs, camera filters, and new position.

MS Paint and Media Player: Antigravity made the windows resizable and kept the Paint drawing when resized.

Credits and Visuals: Claude added the TV-static lines. Antigravity added the Credits tab and the cursor trail.
