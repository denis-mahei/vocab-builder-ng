# Vocab Builder

A web app for learning English words: build your own dictionary, pick new words
from a shared list and train them in both directions, English and Ukrainian.

**[Live demo](https://vocab-builder-ng.vercel.app)**

![Dictionary page](docs/dictionary.png)

## Features

- Registration and login, private pages are closed with route guards
- Personal dictionary: add, edit and delete words
- Search, filter by category and pagination
- Recommended words that can be added to your dictionary in one click
- Training with a results screen: correct answers and mistakes
- Clear error messages for failed requests

## Tech stack

- Angular 22: standalone components, signals, Reactive Forms
- RxJS
- Angular CDK for dialogs and menus
- SCSS, no UI library
- Vercel

## Lighthouse

![Lighthouse report](docs/lighthouse.png)

Pages are lazy loaded, which made the initial bundle 42.5% smaller.

## Decisions

**Where to show an error**

- If a list fails to load, the error is shown instead of the table, because
  there is no content to show.
- If an action fails (delete, save), the app shows a toast, because the page
  content is still there.
- If a form in a modal fails, the error stays inside the modal, so the user
  doesn't lose their input.

**Why I wrote my own toast**

I only needed toast, so I didn't want to add a whole library. It also helped me understand how notifications work. 

## Run locally

```bash
git clone https://github.com/denis-mahei/vocab-builder-ng.git
cd vocab-builder-ng
npm install
npm start
```

Open `http://localhost:4200`.

The backend is provided by GoIT, so no extra setup is needed.
