# REST API servisne radionice. Poslužitelj nema vanjskih ovisnosti, pa npm install nije potreban.
FROM node:24-alpine

WORKDIR /app
# vlasnik je korisnik node, jer poslužitelj pri pokretanju u data/ stvara db.json iz seed.json
COPY --chown=node:node . .
USER node

EXPOSE 4300
CMD ["node", "server.js"]
