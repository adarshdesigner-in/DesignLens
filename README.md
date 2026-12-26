# DesignLens

Check WCAG 2.2 text contrast for two opaque sRGB colors. Runs locally with no dependencies, analytics or uploads.

## Try it

Open index.html in a browser. Pick colors or enter #RRGGBB values. Edit the preview text, swap colors or download a plain-text report. The example starts at 4.35:1. Apply #6D5FDA to reach 4.51:1 against #F6F5FF.

## How it works

The checker compares unrounded relative luminance ratios against AA (4.5 normal, 3 large) and AAA (7 normal, 4.5 large). Large text starts at 18 pt regular or 14 pt bold. Displayed ratios are truncated. Suggestions mix the text color toward black or white until a passing shade is found. They do not guarantee a perceptually closest match. Some backgrounds cannot support AAA normal text.

This checks color pairs only. It cannot assess transparency, gradients, images or overall page accessibility. See [W3C contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

## Contributing

Run node test.js with Node 18+ and open index.html to test the UI. For problems, include both hex codes, the browser, expected result and actual result. Use fictional data for examples. Pull requests should include a regression test for calculation changes.

## License

MIT. See LICENSE.
