# DesignLens usability review

## Scope

Task walkthrough and browser inspection of the local build. No participant sessions or formal WCAG certification. The assessment covers opaque text colors, not every property of the surrounding interface.

| Task | Original friction | Change | Evidence |
| --- | --- | --- | --- |
| Compare colors on a phone | Full results list pushed sample below the first screen | Show ratio first, preview next, detailed table after | Checked 390 px viewport |
| Read the result | Four repeated labels made comparing levels slow | One row per text size, text and symbol beside each outcome | Inspected column and row headers in the accessibility tree |
| Correct a color | A new suggestion replaced the original without recovery | Show the predicted ratio and offer Undo | Applied 6.03 to 7.00 and restored 6.03 |
| Paste a value | Input limited to seven characters could silently truncate alpha values | Validate entire input, support shorthand, block invalid report export | Checked invalid input, #000 and fff |
| Preview a real label | One static sample | Switch between type and interface examples | Tested 80 unbroken characters at 320 and 390 px without page overflow |

## Test with people after launch

Invite a designer, a frontend developer and someone unfamiliar with WCAG. Ask each to use fictional examples, with consent. Avoid prompting them toward a particular control.

1. Would #7061DF on #F6F5FF work for a 16 px caption and a 28 px title? Explain your decision.
2. Improve the caption while keeping the background. Restore the original pair.
3. Preview your own label and download the results. What would you send to a teammate?

Record task completion, errors, points of hesitation and any help requested. Ask what the score meant. Prioritize errors that lead to an incorrect color decision. Retest changes before closing issues. Still needed: physical phone, keyboard-only and screen-reader sessions.
