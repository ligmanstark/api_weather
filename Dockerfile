FROM node:20-alpine

WORKDIR /usr/src/app

# Копируем package.json и yarn.lock
COPY package.json yarn.lock ./
RUN yarn install --frozen-lockfile

# Копируем исходный код
COPY . .

# Собираем TypeScript
RUN yarn build

# Создаем пользователя node для безопасности
RUN chown -R node:node /usr/src/app
USER node

EXPOSE 3001

CMD ["yarn", "start"]
