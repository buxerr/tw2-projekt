# Servisna radionica

Projekt iz kolegija Tehnologije weba 2: jednostranična aplikacija u Reactu za evidenciju uređaja zaprimljenih na popravak, nad REST API-jem koji je zadan uz projekt.

**Domena:** Servisna radionica. Glavni entitet je uređaj (`/devices`), a povezani entitet radni nalog (`/work-orders`). Svaki uređaj pripada klijentu (`/clients`), a svaki radni nalog jednoj usluzi (`/services`).

**Tehnologije:** React 19 (JavaScript), Vite 8, React Router 8, Tailwind CSS 4, a za središnje stanje Context i `useReducer`.

## Pokretanje

Potreban je Node.js 22 ili noviji. Poslužitelj i klijentska aplikacija pokreću se u dva zasebna terminala.

### 1. Poslužitelj (REST API)

Poslužitelj je u mapi `servisna-radionica-backend` i nema vanjskih ovisnosti. Datoteka `.env` za njega nije obavezna, jer su zadane vrijednosti iste kao u `.env.example`.

```bash
cd servisna-radionica-backend
npm install
npm run dev
```

Poslužitelj radi na adresi http://localhost:4300. Naredba `npm run reset` vraća podatke u početno stanje.

### 2. Klijentska aplikacija

U korijenu repozitorija najprije izradite datoteku `.env` iz predloška. Ona sadrži adresu poslužitelja (`VITE_API_URL=http://localhost:4300`).

```bash
cp .env.example .env
```

Na Windowsu umjesto toga upotrijebite naredbu `copy .env.example .env`.

```bash
npm ci
npm run dev
```

Aplikacija se otvara na adresi http://localhost:5173.

### Produkcijska inačica

```bash
npm run build
npm run preview
```

Produkcijska inačica otvara se na adresi http://localhost:4173. Sve adrese rade i pri izravnom upisu i pri osvježavanju stranice.

### Pokretanje u Dockeru

Umjesto dva terminala poslužitelj i klijentska aplikacija mogu se pokrenuti jednom naredbom. Potreban je samo Docker, a datoteke `.env` nisu potrebne.

```bash
docker compose up --build
```

Aplikacija je na adresi http://localhost:8080, a poslužitelj na http://localhost:4300. Naredba `docker compose down` zaustavlja oboje, a pri sljedećem pokretanju podaci su opet u početnom stanju.

### Testovi

```bash
npm test
```

Testovi provjeravaju čiste funkcije iz `src/logic` i reducere središnjeg stanja, bez iscrtavanja komponenata. Pokreću se ugrađenim alatom `node --test`, pa ne trebaju dodatni paketi.

## Račun za isprobavanje

| Adresa e-pošte | Lozinka | Uloga |
|---|---|---|
| `test@servis.hr` | `lozinka123` | korisnik: smije dodavati, uređivati i brisati uređaje |

Popis je dostupan i neprijavljenom korisniku, a unos i izmjene samo prijavljenom.

## Zasloni i rute

| Zaslon | Ruta | Pristup |
|---|---|---|
| Popis uređaja: pretraga, filtar po vrsti, sortiranje i stranicanje | `/devices` (`/` preusmjerava ovamo) | svi |
| Detalj uređaja s radnim nalozima i brisanje uz potvrdu | `/devices/:id` | svi (uređivanje i brisanje samo prijavljeni) |
| Novi uređaj | `/devices/new` | prijavljeni |
| Uređivanje uređaja (isti obrazac, popunjen podacima) | `/devices/:id/edit` | prijavljeni |
| Prijava | `/login` | svi |
| Nepostojeća adresa | `*` | svi |

## Središnje stanje: Context i useReducer

Projekt ima jedan glavni entitet, a zasloni dijele samo dvije stvari: stanje prijave i popis uređaja. Zato je odabran Context s `useReducer`, koji upute dopuštaju za manji opseg. Ne treba dodatna biblioteka, a reduceri su čiste funkcije, kao i sliceovi u Redux Toolkitu.

- **Prijava** ([store/AuthProvider.jsx](src/store/AuthProvider.jsx), [store/authReducer.js](src/store/authReducer.js)): korisnik, provjera spremljenog tokena, tijek prijave (u tijeku, uspjeh, neuspjeh) i istek prijave.
- **Uređaji** ([store/DevicesProvider.jsx](src/store/DevicesProvider.jsx), [store/devicesReducer.js](src/store/devicesReducer.js)): popis uređaja kao keš, tijek dohvata i tijek izmjena (unos, izmjena, brisanje). Popis se dohvaća samo kad ga nema, a uspješna izmjena ga poništava. Detalj i obrazac uzimaju uređaj iz tog popisa, pa isti podatak ne postoji i u komponenti.

Podaci koje upotrebljava samo jedan zaslon ostaju u tom zaslonu: radni nalozi na detalju, popis klijenata u obrascu, pretraga, filtar, sortiranje i stranica popisa te unos u obrascu prije slanja.

## Tablica ispunjenosti ishoda

| Ishod | Zahtjev | Gdje |
|---|---|---|
| I1 | funkcionalna obrada: filtriranje | [src/logic/devices.js:16](src/logic/devices.js#L16) |
| I1 | funkcionalna obrada: sortiranje nad kopijom (`toSorted`) | [src/logic/devices.js:37](src/logic/devices.js#L37) |
| I1 | funkcionalna obrada: izračun (`reduce`) | [src/logic/workOrders.js:24](src/logic/workOrders.js#L24) |
| I1 | funkcionalna obrada: grupiranje po statusu (`reduce`) | [src/logic/workOrders.js:29](src/logic/workOrders.js#L29) |
| I1 | nepromjenjivost: nova vrijednost spread operatorom | [src/hooks/useForm.js:13](src/hooks/useForm.js#L13), [src/logic/validation.js:7](src/logic/validation.js#L7) |
| I1 | nepromjenjivost: reducer vraća novi objekt | [src/store/devicesReducer.js:16](src/store/devicesReducer.js#L16) |
| I1 | modularna struktura | mape [components](src/components), [hooks](src/hooks), [services](src/services), [store](src/store), [logic](src/logic) i [pages](src/pages), a testovi u [tests](tests) |
| I1 | vlastiti hook `useForm` | [src/hooks/useForm.js:7](src/hooks/useForm.js#L7); upotreba: [DeviceForm.jsx:14](src/components/DeviceForm.jsx#L14), [LoginForm.jsx:8](src/components/LoginForm.jsx#L8) |
| I1 | vlastiti hook `useAuth` | [src/hooks/useAuth.js:5](src/hooks/useAuth.js#L5); upotreba: [Layout.jsx:15](src/components/Layout.jsx#L15), [ProtectedRoute.jsx:8](src/components/ProtectedRoute.jsx#L8), [LoginPage.jsx:8](src/pages/LoginPage.jsx#L8), [DevicesPage.jsx:27](src/pages/DevicesPage.jsx#L27) |
| I1 | vlastiti hook `useDevices` | [src/hooks/useDevices.js:5](src/hooks/useDevices.js#L5); upotreba: [DevicesPage.jsx:20](src/pages/DevicesPage.jsx#L20), [DeviceDetailPage.jsx:22](src/pages/DeviceDetailPage.jsx#L22), [DeviceFormPage.jsx:28](src/pages/DeviceFormPage.jsx#L28), [DeviceActions.jsx:9](src/components/DeviceActions.jsx#L9) |
| I1 | čiste funkcije | [src/logic/pagination.js:5](src/logic/pagination.js#L5), [src/logic/validation.js:4](src/logic/validation.js#L4), [src/store/authReducer.js:17](src/store/authReducer.js#L17) |
| I1 | čiste funkcije ispitane bez iscrtavanja (`npm test`) | [tests/devices.test.js](tests/devices.test.js), [tests/forms.test.js](tests/forms.test.js), [tests/workOrders.test.js](tests/workOrders.test.js), [tests/reducers.test.js](tests/reducers.test.js) |
| I2 | moderni JavaScript: template literal, destrukturiranje, moduli | [src/services/http.js:37](src/services/http.js#L37), [src/components/DeviceInfo.jsx:4](src/components/DeviceInfo.jsx#L4) |
| I2 | servisni sloj: `fetch` samo u servisu | [src/services/http.js:37](src/services/http.js#L37) |
| I2 | bazna adresa iz varijable okoline | [src/services/http.js:3](src/services/http.js#L3), [.env.example](.env.example) |
| I2 | REST: `GET` | [src/services/devicesService.js:4](src/services/devicesService.js#L4) |
| I2 | REST: `POST` | [src/services/devicesService.js:9](src/services/devicesService.js#L9) |
| I2 | REST: `PUT` | [src/services/devicesService.js:11](src/services/devicesService.js#L11) |
| I2 | REST: `DELETE` | [src/services/devicesService.js:13](src/services/devicesService.js#L13) |
| I2 | pet stanja: mirovanje, učitavanje, pogreška, prazan rezultat, uspjeh | [src/pages/DevicesPage.jsx:66](src/pages/DevicesPage.jsx#L66) do [70](src/pages/DevicesPage.jsx#L70) |
| I2 | pogreška: nedostupan poslužitelj | [src/services/http.js:44](src/services/http.js#L44) |
| I2 | pogreška: status 401 | [src/services/http.js:56](src/services/http.js#L56) |
| I2 | pogreška: status 5xx (razumljiva poruka) | [src/services/http.js:58](src/services/http.js#L58) |
| I2 | tehnički tekst pogreške ide u konzolu | [src/services/http.js:53](src/services/http.js#L53) |
| I3 | zajednički raspored | [src/App.jsx:14](src/App.jsx#L14), [src/components/Layout.jsx:62](src/components/Layout.jsx#L62) |
| I3 | ugniježđena ruta | [src/App.jsx:17](src/App.jsx#L17) |
| I3 | parametrizirana ruta | [src/App.jsx:19](src/App.jsx#L19) |
| I3 | obrada nepostojeće adrese | [src/App.jsx:27](src/App.jsx#L27) |
| I3 | vlastite komponente s propsima | 20 komponenata u [src/components](src/components) |
| I3 | komponenta koja prima `children` | [src/components/Alert.jsx:7](src/components/Alert.jsx#L7), [src/components/ConfirmPanel.jsx:4](src/components/ConfirmPanel.jsx#L4) |
| I3 | `key` je identifikator zapisa | [src/components/DevicesTable.jsx:34](src/components/DevicesTable.jsx#L34), [src/components/WorkOrdersTable.jsx:31](src/components/WorkOrdersTable.jsx#L31) |
| I3 | obrazac: provjera unosa na klijentu | [src/hooks/useForm.js:22](src/hooks/useForm.js#L22), [src/logic/deviceForm.js:34](src/logic/deviceForm.js#L34) |
| I3 | obrazac: pogreške poslužitelja uz polje | [src/hooks/useForm.js:28](src/hooks/useForm.js#L28), [src/components/TextField.jsx:35](src/components/TextField.jsx#L35) |
| I3 | obrazac: zaštita od dvostruke predaje | [src/store/DevicesProvider.jsx:39](src/store/DevicesProvider.jsx#L39), [src/store/AuthProvider.jsx:47](src/store/AuthProvider.jsx#L47), [src/pages/DeviceFormPage.jsx:100](src/pages/DeviceFormPage.jsx#L100) |
| I3 | zaštićene rute | [src/App.jsx:21](src/App.jsx#L21), [src/components/ProtectedRoute.jsx:11](src/components/ProtectedRoute.jsx#L11) |
| I3 | povratak na traženu adresu nakon prijave | [src/pages/LoginPage.jsx:11](src/pages/LoginPage.jsx#L11) |
| I3 | responzivnost (375 px) | [src/components/Layout.jsx:30](src/components/Layout.jsx#L30), [src/components/DevicesTable.jsx:16](src/components/DevicesTable.jsx#L16) |
| I3 | pristupačnost: oznaka uz svako polje | [src/components/TextField.jsx:13](src/components/TextField.jsx#L13), [src/components/SelectField.jsx:5](src/components/SelectField.jsx#L5) |
| I3 | pristupačnost: tipkovnica, `aria-sort`, `role="alert"` | [src/components/SortableHeader.jsx:7](src/components/SortableHeader.jsx#L7), [src/components/Alert.jsx:11](src/components/Alert.jsx#L11) |
| I4 | središnje stanje: Context i `useReducer` | [src/store/AuthProvider.jsx:11](src/store/AuthProvider.jsx#L11), [src/store/DevicesProvider.jsx:10](src/store/DevicesProvider.jsx#L10) |
| I4 | asinkrone radnje: dohvat u tijeku, uspjeh, neuspjeh | [src/store/DevicesProvider.jsx:22](src/store/DevicesProvider.jsx#L22), [src/store/devicesReducer.js:15](src/store/devicesReducer.js#L15) |
| I4 | asinkrone radnje: izmjene i prijava prolaze kroz stanje | [src/store/DevicesProvider.jsx:41](src/store/DevicesProvider.jsx#L41), [src/store/devicesReducer.js:21](src/store/devicesReducer.js#L21), [src/store/AuthProvider.jsx:49](src/store/AuthProvider.jsx#L49) |
| I4 | perzistencija prijave | [src/services/tokenStorage.js:3](src/services/tokenStorage.js#L3), [src/store/AuthProvider.jsx:29](src/store/AuthProvider.jsx#L29) |
| I4 | istek tokena obrađen na jednom mjestu | [src/services/http.js:56](src/services/http.js#L56), [src/store/AuthProvider.jsx:17](src/store/AuthProvider.jsx#L17) |
| I4 | keširanje s poništavanjem nakon izmjene | [src/store/DevicesProvider.jsx:34](src/store/DevicesProvider.jsx#L34), [src/store/devicesReducer.js:24](src/store/devicesReducer.js#L24) |
| I4 | jedan izvor istine: uređaj se uzima iz središnjeg stanja | [src/pages/DeviceDetailPage.jsx:23](src/pages/DeviceDetailPage.jsx#L23), [src/pages/DeviceFormPage.jsx:29](src/pages/DeviceFormPage.jsx#L29) |
| I4 | jedan izvor istine: izvedene vrijednosti se izračunavaju | [src/pages/DevicesPage.jsx:49](src/pages/DevicesPage.jsx#L49), [src/store/AuthProvider.jsx:70](src/store/AuthProvider.jsx#L70) |

## Upotreba jezičnih modela

Pri izradi projekta upotrijebljen je jezični model Claude (Anthropic), kroz alat Claude Code. Model je pisao kod komponenata, logike, servisnog sloja i središnjeg stanja, provjeravao rad aplikacije u pregledniku i napisao ovu datoteku. Rješenja su nastajala korak po korak, prema uputama projektnog zadatka.
