# Node image. 21 causes compilation issues with webpack and postcss
FROM node:20-alpine
# Install the packages
RUN mkdir /marketplace-web
WORKDIR /marketplace-web
COPY jsconfig.json next.config.js config.*.json package.json /marketplace-web/
COPY app/ /marketplace-web/app/
COPY i18n/ /marketplace-web/i18n/
COPY pages/ /marketplace-web/pages/
COPY pagesComponents/ /marketplace-web/pagesComponents/
COPY public/ /marketplace-web/public/
RUN find /marketplace-web/ -type f -exec chmod a-x {} \; 
RUN apk add yarn
RUN apk add --no-cache --virtual .gyp python3 make g++ 
RUN yarn install && yarn run build
RUN apk del .gyp

ENTRYPOINT ["yarn", "start"]
