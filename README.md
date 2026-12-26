# DesignLens

Check WCAG 2.2 text contrast for two opaque sRGB colors. Runs locally with no dependencies, analytics or uploads.

## Try it

Open index.html in a browser. Pick colors or enter #RRGGBB values. Edit the preview text, swap colors or download a plain-text report. The default pair scores 6.03:1. Apply #4C39B6 to reach AAA at 7.00:1 or choose Undo to restore the original shade. Switch to Interface to see the same pair on a sample call to action. Three-digit hex and values without a leading # work in the browser.

## How it works

The checker compares unrounded relative luminance ratios against AA (4.5 normal, 3 large) and AAA (7 normal, 4.5 large). Large text starts at 18 pt regular or 14 pt bold. Displayed ratios are truncated. Suggestions mix the text color toward black or white until a passing shade is found. They do not guarantee a perceptually closest match. Some backgrounds cannot support AAA normal text.

This checks color pairs only. It cannot assess transparency, gradients, images or overall page accessibility. See [W3C contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

## Check a whole palette with Python

Use the browser for exploring individual fixes and the command line for checking a design system before release. The Python tool uses only the standard library. Tested on Python 3.13.

    python designlens.py palette.csv
    python designlens.py palette.csv --json

Copy palette.csv and replace the sample rows with your components. Save as UTF-8 with these columns in order.

    name,text,background,target
    Muted caption,#7061DF,#F6F5FF,AA
    Large heading,#7061DF,#F6F5FF,AA-large

Choose AA, AA-large, AAA or AAA-large. The checker relies on your classification of text size. A 4.35:1 ratio passes AA for large headings but fails AA for normal captions. Enter this pair in index.html and apply the suggested #6D5FDA for the caption to reach 4.51:1.

Try the failure case with python designlens.py failing-example.csv. Copy the file, replace #7061DF with #6D5FDA and run the command on your copy to see the change.

The exit code is 0 if every pair passes, 1 for contrast failures and 2 for invalid input. JSON output includes the unrounded ratio. Errors go to standard error. To guard a palette in continuous integration, replace the example palette with the actual colors used by your project.

Run python -m unittest -v and node test.js before submitting changes. The included GitHub Actions workflow runs both suites on pushes and pull requests after publication.

## Contributing

Run node test.js with Node 18+ and open index.html to test the UI. For problems, include both hex codes, the browser, expected result and actual result. Use fictional data for examples. Pull requests should include a regression test for calculation changes.

## License

MIT. See LICENSE.
