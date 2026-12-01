// One-Line Language Roast — make.fun bounty u-kiencx-one-line-language-roast-2f3f1500
// Entry: a sharp roast of Rust, written as a single line to /output/entry.txt

const ENTRY = "Rust: where the borrow checker is your best friend who constantly reminds you that you're doing everything wrong.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
require('fs').mkdirSync(outputDir, { recursive: true });
require('fs').writeFileSync(`${outputDir}/entry.txt`, ENTRY + '\n');