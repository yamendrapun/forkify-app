# Forkify

A recipe app in plain JavaScript. Search for a recipe, change the number of servings, save your favorites and add your own.

**Demo:** https://forkify-yamendra.netlify.app/

![A pizza recipe next to the search results](docs/screenshot.jpg)

I built this in 2021 while following Jonas Schmedtmann's JavaScript course. Later I came back to it to fix bugs, make it work on phones and add new features, such as the shopping list.

## Features

- Search recipes, with 10 results on each page
- Change the servings, and the ingredient amounts change too
- Bookmark recipes, which stay saved in the browser
- Put the ingredients of any recipe on a shopping list, where the same ingredient is added up
- Add your own recipe, with as many ingredients as you need
- Works on computers and phones

## Built with

- JavaScript, with separate files for the data (model), the pages (views) and the control (controller)
- Sass for the styles
- Parcel to build it
- The [Forkify API](https://forkify-api.jonas.io/) for the recipes

## Run it on your computer

You need [Node.js](https://nodejs.org/). I tested it with version 22.

```bash
npm install
npm start
```

Then open http://localhost:1234.

To build the website into the `dist` folder, run `npm run build`.

If a style change doesn't show up, delete the `.parcel-cache` folder and start again.
