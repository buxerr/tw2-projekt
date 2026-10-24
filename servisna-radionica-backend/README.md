# Servisna radionica — REST API

Poslužitelj za projekt iz kolegija Tehnologije weba 2. Evidencija uređaja zaprimljenih na popravak, klijenata, radnih naloga i usluga.

## Pokretanje

Potreban je Node.js 20 ili noviji. Poslužitelj nema vanjskih ovisnosti.

```bash
npm install
npm run dev
```

Poslužitelj radi na adresi http://localhost:4300. Naredba `npm run reset` vraća podatke u početno stanje.

## Postavke (.env)

| Postavka | Značenje |
|---|---|
| `PORT` | vrata poslužitelja (zadano 4300) |
| `REQUIRE_AUTH` | `true`: izmjene zahtijevaju token; `false`: izmjene su dopuštene bez prijave |
| `JWT_SECRET` | tajni ključ za potpisivanje tokena |
| `JWT_EXPIRES_IN` | trajanje tokena u sekundama (zadano 7200) |
| `CORS_ORIGIN` | `localhost` dopušta svaku adresu na localhostu; može se navesti popis adresa odvojenih zarezom ili `*` |
| `DELAY_MS` | umjetno kašnjenje svakog odgovora u milisekundama, za isprobavanje stanja učitavanja |

Izmjene podataka zahtijevaju prijavu (REQUIRE_AUTH=true).

## Ispitni računi

Svi računi imaju lozinku `lozinka123`.

| Adresa e-pošte | Uloga | Opis |
|---|---|---|
| goran.pavic@servis.hr | `staff` | voditelj |
| test@servis.hr | `user` | korisnik |

Popis svih korisnika dostupan je djelatniku na ruti `GET /users`.

## Prijava

```http
POST /login
Content-Type: application/json

{ "email": "test@servis.hr", "password": "lozinka123" }
```

Odgovor sadrži token i podatke o korisniku:

```json
{ "token": "eyJhbGciOi…", "user": { "id": 3, "name": "Ispitni korisnik", "email": "test@servis.hr", "role": "user" } }
```

Token se šalje u zaglavlju svakog sljedećeg zahtjeva: `Authorization: Bearer <token>`. Ruta `GET /me` vraća prijavljenog korisnika, a `POST /register` s poljima `name`, `email` i `password` izrađuje novi račun i odmah vraća token. Neispravan ili istekao token uvijek vraća status 401.

## Resursi

### `/services` (8 zapisa u početnim podacima)

| Polje | Vrsta | Obavezno | Pravila | Opis |
|---|---|---|---|---|
| `id` | broj | — | dodjeljuje poslužitelj | identifikator |
| `name` | tekst | da | 2–60 znakova, jedinstveno | naziv usluge |
| `price` | broj | da | od 0 do 5000 | cijena u EUR |

### `/clients` (26 zapisa u početnim podacima)

| Polje | Vrsta | Obavezno | Pravila | Opis |
|---|---|---|---|---|
| `id` | broj | — | dodjeljuje poslužitelj | identifikator |
| `name` | tekst | da | 2–80 znakova | ime i prezime ili naziv tvrtke |
| `email` | tekst | da | oblik `^[^\s@]+@[^\s@]+\.[^\s@]+$`, jedinstveno | adresa e-pošte |
| `phone` | tekst | da | oblik `^\+?[0-9 ]{8,16}$` | telefon |

### `/devices` (46 zapisa u početnim podacima)

| Polje | Vrsta | Obavezno | Pravila | Opis |
|---|---|---|---|---|
| `id` | broj | — | dodjeljuje poslužitelj | identifikator |
| `clientId` | identifikator | da | → /clients | klijent |
| `type` | tekst (popis) | da |  | `laptop`, `phone`, `tablet`, `desktop` ili `console` |
| `brand` | tekst | da | 2–40 znakova | proizvođač |
| `model` | tekst | da | 1–60 znakova | model |
| `serialNumber` | tekst | da | oblik `^[A-Z0-9]{8,14}$`, jedinstveno | serijski broj, 8 do 14 velikih slova i znamenaka |

### `/work-orders` (114 zapisa u početnim podacima)

| Polje | Vrsta | Obavezno | Pravila | Opis |
|---|---|---|---|---|
| `id` | broj | — | dodjeljuje poslužitelj | identifikator |
| `orderNumber` | tekst | da | oblik `^RN-\d{4}-\d{4}$`, jedinstveno | broj naloga, npr. RN-2026-0042 |
| `deviceId` | identifikator | da | → /devices | uređaj |
| `serviceId` | identifikator | da | → /services | usluga |
| `receivedAt` | datum GGGG-MM-DD | da |  | datum zaprimanja |
| `pickupAt` | datum GGGG-MM-DD | ne |  | datum preuzimanja |
| `status` | tekst (popis) | ne | zadano: `"received"` | `received`, `in-progress`, `done`, `picked-up` ili `cancelled` |
| `description` | tekst | da | 5–500 znakova | opis kvara |

### Pravila poslovanja

- Datum preuzimanja ne smije biti prije datuma zaprimanja, a nalog sa statusom `picked-up` mora ga imati.
- Uređaj smije imati samo jedan otvoren nalog (`received`, `in-progress` ili `done`); pogreška se vraća uz polje `deviceId`.
- Novi nalog ima status `received`. Dopušteni prijelazi: `received` → `in-progress` ili `cancelled`, `in-progress` → `done` ili `cancelled`, `done` → `picked-up`.
- Brisanjem uređaja brišu se i njegovi nalozi. Klijent s uređajima ni usluga koja se upotrebljava ne mogu se obrisati.

### Ovlasti

Čitanje je javno. Klijente, uređaje i naloge mijenja svaki prijavljeni korisnik, a usluge samo djelatnik (`staff`).

## Rute

Za svaki resurs vrijede iste rute:

| Metoda i ruta | Opis | Uspješan odgovor |
|---|---|---|
| `GET /resurs` | svi zapisi | 200, polje |
| `GET /resurs?_page=1&_per_page=10` | jedna stranica | 200, objekt s poljem `data` |
| `GET /resurs/:id` | jedan zapis | 200, objekt |
| `GET /roditelj/:id/dijete` | zapisi povezani s roditeljem | 200, polje |
| `POST /resurs` | novi zapis | 201, izrađeni zapis |
| `PUT /resurs/:id` | zamjena cijelog zapisa | 200, zapis |
| `PATCH /resurs/:id` | izmjena dijela zapisa | 200, zapis |
| `DELETE /resurs/:id` | brisanje | 204, bez tijela |

### Upitni parametri

| Parametar | Primjer | Značenje |
|---|---|---|
| polje | `?categoryId=2` | točna vrijednost; ponavljanjem parametra dobiva se „ili” |
| `_gte`, `_lte`, `_gt`, `_lt`, `_ne`, `_like` | `?dailyPrice_gte=20` | usporedba; isto vrijedi zapis `dailyPrice:gte=20` |
| `q` | `?q=canon` | pretraga po svim tekstnim poljima |
| `_sort` | `?_sort=-dailyPrice,name` | sortiranje; znak minus označava silazni redoslijed |
| `_page`, `_per_page` | `?_page=2&_per_page=20` | straničenje |
| `_embed` | `?_embed=category` | uključuje nadređeni zapis ili popis povezanih zapisa |

Odgovor sa straničenjem:

```json
{ "first": 1, "prev": 1, "next": 3, "last": 5, "pages": 5, "items": 46, "data": [ … ] }
```

Primjeri:

```http
GET /devices?_page=1&_per_page=10
GET /devices?type=laptop&_sort=brand,model
GET /devices?q=lenovo
GET /devices/4?_embed=client
GET /devices/4/work-orders
POST /work-orders
```

## Pogreške

Svaka pogreška vraća objekt s porukom na hrvatskom jeziku, prikladnom za prikaz korisniku.

| Status | Kada | Tijelo |
|---|---|---|
| 400 | neispravni podaci | `{ "message": "Podaci nisu ispravni.", "fields": { "polje": "poruka" } }` |
| 401 | nema tokena, ili je neispravan ili istekao | `{ "message": "…" }` |
| 403 | korisnik nema ovlasti | `{ "message": "Nemate ovlasti za ovu radnju." }` |
| 404 | zapis ili ruta ne postoji | `{ "message": "Zapis ne postoji." }` |
| 409 | zapis se ne može obrisati zbog povezanih zapisa | `{ "message": "…" }` |

Objekt `fields` sadrži po jednu poruku za svako neispravno polje, pa se poruka može prikazati uz odgovarajuće polje obrasca.
