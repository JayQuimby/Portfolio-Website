# Portfolio-Website

This is a simple flask app that displays my profesional portfolio. you can visit it [here](https://jayquimby.pythonanywhere.com/)

If you would like to use this as a template go for it! I recommend using pythonanywhere because it is FREE!


## Deployment

Deployed by [Komodo](https://komo.do) on host `quimbits` from `compose.yaml`. The image is a multi-stage build (Node 22 builds the Vite frontend, Python 3.12 runs Flask under gunicorn on port 8000 as non-root uid 10001, read-only rootfs, all capabilities dropped). No ports are published; Traefik routes `info.quimbits.com` to `http://portfolio:8000` over the external `edge` network.

Local test: `docker build -t portfolio:test . && docker run --rm --read-only --tmpfs /tmp -p 127.0.0.1:8000:8000 portfolio:test`
