# ==================================================
# Package install Layer
FROM node:22.11.0-slim AS node_modules
RUN apt-get -qy update && apt-get -qy install openssl
WORKDIR /modules

COPY package*.json ./
RUN npm i --force && npm cache clean --force 

COPY prisma ./prisma
RUN npm run prisma:generate


# ==================================================
# Run Layer
FROM node:22.11.0-slim
WORKDIR /usr/src/app

RUN apt-get -qy update && apt-get -qy install openssl procps curl gnupg

RUN echo "deb http://packages.cloud.google.com/apt cloud-sdk main" | tee -a /etc/apt/sources.list.d/google-cloud-sdk.list \
    && curl https://packages.cloud.google.com/apt/doc/apt-key.gpg | apt-key add - \
    && apt-get update -y && apt-get install -y google-cloud-sdk

COPY --from=node_modules /modules/node_modules ./node_modules