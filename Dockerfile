# pull official base image
FROM node:22-alpine

# set working directory
WORKDIR /app

# add `/app/node_modules/.bin` to $PATH
ENV PATH="/app/node_modules/.bin:$PATH"

# install app dependencies
COPY --chown=node:node package.json yarn.lock ./
RUN yarn install --frozen-lockfile && chown -R node:node /app

# copy app inside image
COPY --chown=node:node . .

# run as non-root user
USER node

# start app
CMD ["yarn", "start"]
