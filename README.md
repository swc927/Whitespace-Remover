# Whitespace Remover

A tiny web app that removes all whitespace from pasted text and copies the result automatically. It handles Unicode whitespace, including full width spaces used with Chinese and Latin scripts, and also removes common zero width spacing characters.

## Features
- Paste or type text, whitespace is removed instantly
- Auto copy on paste, with a manual Copy button as well
- Works offline, no build tools required
- Friendly UI with a glowing aesthetic

## Run locally
1. Download and unzip this project.
2. Open `index.html` in a modern browser.
3. Paste something into the left box and get a clean result on the right.
4. Auto copy works on localhost or HTTPS due to browser security.

## Deploy on GitHub Pages
1. Create a repository on GitHub named `whitespace_remover`.
2. Push the files from your machine.
3. In the repository settings, enable Pages and choose `main` as the branch and `/root` as the folder.

## Git commands quick start
```bash
git init
git add .
git commit -m "Initial commit for Whitespace Remover"
git branch -M main
git remote add origin https://github.com/<your-user>/whitespace_remover.git
git push -u origin main
```

## How it works
The core uses a Unicode aware regular expression:  
`/[\p{White_Space}\u200B-\u200D\u2060]+/gu`  
This strips all Unicode whitespace plus common zero width spacing characters. For example:

Input: `今 日 天 气 很 好   Hello  world`  
Output: `今天天气很好Helloworld`

## Tool update

Remove spacing without breaking joined emoji or script shaping.
