# Stage 1: build the React frontend
FROM node:22.22.3-alpine3.24 AS frontend-build
WORKDIR /frontend
COPY frontend/package.json frontend/package-lock.json ./
RUN npm ci
COPY frontend/ ./
RUN npm run build

# Stage 2: Flask app served by gunicorn (non-root)
FROM python:3.12.16-slim
ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1
WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt \
    && useradd --system --uid 10001 --no-create-home --shell /usr/sbin/nologin app

COPY src/ /app
# Vite build output is served by Flask from static/dist
COPY --from=frontend-build /frontend/dist /app/static/dist

USER 10001
EXPOSE 8000

# /dev/shm worker tmp dir keeps gunicorn working with a read-only rootfs
CMD ["gunicorn", "--bind", "0.0.0.0:8000", "--workers", "2", "--threads", "2", "--timeout", "30", "--worker-tmp-dir", "/dev/shm", "--no-control-socket", "--access-logfile", "-", "app:guni_app"]
