# #149 Brand Name Generator (Beginner)

Generate business name ideas from a keyword, industry, and style.

## Features
- Inputs: keyword, optional second keyword, industry (tech, food, fitness, fashion, finance, creative, general), style (modern, classic, playful, premium), count (12/18/24)
- Generation logic: industry prefix/suffix banks + style banks, keyword blending, two-keyword combinations, de-duplication
- Suggested domain shown per name, copy-to-clipboard, favorites list saved in localStorage
- Regenerate for a fresh set; validation for empty/short keywords

## How to run
Double-click `index.html`. Works offline.

## Tech
Single self-contained HTML file, inline CSS and vanilla JavaScript.

## Honest limitations
- Names are combinatorial suggestions only - no trademark or domain availability check is performed (the .com shown is a guess to verify elsewhere).
- Favorites are stored per browser only.

Built by MITHAIGHAR TOUFIQ
