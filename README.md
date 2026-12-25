# Gupt Lipi (गुप्त लिपि)

A secret-script encoder and decoder built around a 26-symbol alphabet designed by Tarun Tripathi.

**Live demo:** https://tarun-tripathi.github.io/gupt-lipi/

![Gupt Lipi](docs/screenshot.png)

## Features

- **Encode** text as you type
- **Open** PDF, Word (.docx) and text files
- **Decode** a note by tapping its symbols on a keypad
- **Save** the encoded text as a PDF
- Runs in the browser, with no server; your text is not uploaded

## The original handwritten alphabet

I designed these symbols on paper first. This is the original page.

<img src="docs/handwritten.jpg" alt="Handwritten alphabet page" width="420">

## The alphabet

![All 26 symbols](docs/alphabet.png)

The symbols follow families: corners (A-D), curves (E-H), curves with a line (I-L), loops (M-P), T shapes (Q-T) and circles (U-Z).

## Tech stack

HTML, CSS, JavaScript, inline SVG, PDF.js, Mammoth.js, GitHub Pages, GitHub Actions.

## Run locally

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Tests

```bash
node --test tests/*.test.js
```

## Project structure

| Path | Purpose |
|---|---|
| `index.html` | Page layout |
| `styles.css` | Design |
| `symbols.js` | The alphabet |
| `script.js` | Encoding, decoding and file reading |
| `tests/` | Alphabet checks |

## Limitations

- This is a substitution cipher for fun and personal notes, **not secure encryption**.
- Only English letters are encoded. Numbers, punctuation and other scripts stay as they are.
- Scanned PDFs and images are not supported, and file layout is not preserved.
- Opening PDF or Word files needs internet to load the reader libraries.

## Ideas for later

Short symbols for common words, symbols for numbers and an installable font.

## Licence

[MIT](LICENSE)
