# MetaClear

**See what your photo reveals, and remove it before you share.**

MetaClear shows the hidden data inside a photo and gives you a clean copy without it. It runs entirely in your browser, so your photo is never uploaded.

**[Try it live](https://metaclear-three.vercel.app/)**

## Features

- **Private:** photos are processed on your device
- **Clear results:** location, device, capture time and software at a glance
- **One-click cleaning:** download a copy with the hidden data removed
- **Polished interface:** dark glass design with smooth motion
- **Responsive:** adapts to phone and desktop screens

## How it works

1. **Choose** a photo. The browser reads it locally.
2. **Inspect** its metadata, read with [exifr](https://github.com/MikeKovarik/exifr).
3. **Clean** it. The image is redrawn on an HTML canvas, which keeps only pixels, and exported as a new PNG.

## Built with

HTML, CSS, JavaScript and exifr

## Run locally

```bash
git clone https://github.com/RahulPatil-15/metaclear.git
cd metaclear
```

Then open `index.html` in your browser. An internet connection is needed to load exifr.

## Limitations

- The cleaned file is always a PNG, so it can be larger than the original.
- Visible content such as faces or number plates is not hidden.

## Scope

- [ ] Drag and drop
- [ ] Batch cleaning with ZIP download
- [ ] Lossless JPEG cleaning
- [ ] Offline support
