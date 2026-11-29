# Memoria

A memory palace for a polymath's canon: verbatim, structural, factual and language memory on FSRS scheduling, with curriculum targets. Canon data lives in `canon/`.

## Running locally

Serve the folder rather than opening `index.html` directly, so the data files load:

```sh
python3 -m http.server 8000
# then open http://localhost:8000/
```

GitHub Pages also works: Settings → Pages → deploy from the `main` branch.

Progress is kept in the browser's `localStorage`, per browser and per origin.

Claude-examined generative probes and import from Drive and Notion call the Claude artifact runtime (`window.claude`), so they work only when the app runs as a Claude artifact.
