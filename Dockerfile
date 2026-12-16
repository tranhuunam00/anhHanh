# Multi-stage Dockerfile for DailyDictation Studio Enterprise

# -------------------------------------------------------------
# Stage 1: Build React Frontend Bundle
# -------------------------------------------------------------
FROM node:22-alpine AS frontend-builder
WORKDIR /app/frontend

# Install dependencies
COPY frontend/package*.json ./
RUN npm install

# Copy source & lightweight static assets (exclude 2GB+ public/audio from Vite copy)
COPY frontend/index.html frontend/vite.config.js ./
COPY frontend/src/ ./src/
COPY frontend/public/images/ ./public/images/
COPY frontend/public/roots/ ./public/roots/
COPY frontend/public/*.svg frontend/public/*.jpg frontend/public/*.png frontend/public/*.js ./public/
RUN NODE_OPTIONS="--max-old-space-size=2048" npm run build

# -------------------------------------------------------------
# Stage 2: Python Backend & Production Web Server
# -------------------------------------------------------------
FROM python:3.11-slim
WORKDIR /app

# Install Python requirements
COPY requirements.txt ./
RUN pip install -r requirements.txt

# Copy static audio once into final image (cached across code-only deploys; mounted at /audio by server.py)
COPY frontend/public/audio/ ./frontend/public/audio/

# Copy backend code, static documentation, and scripts
COPY app/ ./app/
COPY scripts/ ./scripts/
COPY server.py ./
COPY tai_lieu/ ./tai_lieu/

# Copy built frontend dist from Stage 1
COPY --from=frontend-builder /app/frontend/dist/ ./frontend/dist/

# Ensure data directories exist
RUN mkdir -p /app/data /app/data/cache/raw

# Ports and runtime configurations
EXPOSE 5100
ENV PORT=5100
ENV RUNNING_IN_DOCKER=1
ENV PYTHONUNBUFFERED=1

# Start Uvicorn Single-Port Production Server
CMD ["python", "-m", "uvicorn", "server:app", "--host", "0.0.0.0", "--port", "5100"]
