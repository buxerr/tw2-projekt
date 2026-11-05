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

## Račun za isprobavanje

| Adresa e-pošte | Lozinka | Uloga |
|---|---|---|
| `test@servis.hr` | `lozinka123` | korisnik: smije dodavati, uređivati i brisati uređaje |

Popis je dostupan i neprijavljenom korisniku, a unos i izmjene samo prijavljenom.

## Zasloni i rute

| Zaslon | Ruta | Pristup |
|---|---|---|
| Popis uređaja: pretraga, filtar po vrsti, sortiranje i stranicanje | `/devices` (`/` preusmjerava ovamo) | svi |
| Detalj uređaja s radnim nalozima i brisanje uz potvrdu | `/devices/:id` | svi (brisanje samo prijavljeni) |
| Novi uređaj | `/devices/new` | prijavljeni |
| Uređivanje uređaja (isti obrazac, popunjen podacima) | `/devices/:id/edit` | prijavljeni |
| Prijava | `/login` | svi |
| Nepostojeća adresa | `*` | svi |

## Središnje stanje: Context i useReducer

Projekt ima jedan glavni entitet, a zasloni dijele samo dvije stvari: stanje prijave i popis uređaja. Zato je odabran Context s `useReducer`, koji upute dopuštaju za manji opseg. Ne treba dodatna biblioteka, a reduceri su čiste funkcije, kao i sliceovi u Redux Toolkitu.

- **Prijava** ([store/AuthProvider.jsx](src/store/AuthProvider.jsx), [store/authReducer.js](src/store/authReducer.js)): korisnik, provjera spremljenog tokena i istek prijave.
- **Uređaji** ([store/DevicesProvider.jsx](src/store/DevicesProvider.jsx), [store/devicesReducer.js](src/store/devicesReducer.js)): popis uređaja kao keš, praćenje dohvata te unos, izmjena i brisanje.

Podaci koje upotrebljava samo jedan zaslon ostaju u tom zaslonu: detalj uređaja s nalozima, popis klijenata u obrascu, pretraga i sortiranje.

## Tablica ispunjenosti ishoda

| Ishod | Zahtjev | Gdje |
|---|---|---|
| I1 | funkcionalna obrada: filtriranje | [src/logic/devices.js:16](src/logic/devices.js#L16) |
| I1 | funkcionalna obrada: sortiranje nad kopijom (`toSorted`) | [src/logic/devices.js:32](src/logic/devices.js#L32) |
| I1 | funkcionalna obrada: izračun (`reduce`) | [src/logic/workOrders.js:24](src/logic/workOrders.js#L24) |
| I1 | funkcionalna obrada: grupiranje po statusu (`reduce`) | [src/logic/workOrders.js:29](src/logic/workOrders.js#L29) |
| I1 | nepromjenjivost: nova vrijednost spread operatorom | [src/hooks/useForm.js:17](src/hooks/useForm.js#L17), [src/logic/validation.js:7](src/logic/validation.js#L7) |
| I1 | nepromjenjivost: reducer vraća novi objekt | [src/store/devicesReducer.js:9](src/store/devicesReducer.js#L9) |
| I1 | modularna struktura | mape [components](src/components), [hooks](src/hooks), [services](src/services), [store](src/store), [logic](src/logic) i [pages](src/pages) |
| I1 | vlastiti hook `useForm` | [src/hooks/useForm.js:6](src/hooks/useForm.js#L6); upotreba: [DeviceForm.jsx:13](src/components/DeviceForm.jsx#L13), [LoginForm.jsx:7](src/components/LoginForm.jsx#L7) |
| I1 | vlastiti hook `useAuth` | [src/hooks/useAuth.js:5](src/hooks/useAuth.js#L5); upotreba: [Layout.jsx:15](src/components/Layout.jsx#L15), [ProtectedRoute.jsx:8](src/components/ProtectedRoute.jsx#L8), [LoginPage.jsx:7](src/pages/LoginPage.jsx#L7), [DevicesPage.jsx:27](src/pages/DevicesPage.jsx#L27) |
| I1 | vlastiti hook `useDevices` | [src/hooks/useDevices.js:5](src/hooks/useDevices.js#L5); upotreba: [DevicesPage.jsx:20](src/pages/DevicesPage.jsx#L20), [DeviceDetailPage.jsx:26](src/pages/DeviceDetailPage.jsx#L26), [DeviceFormPage.jsx:18](src/pages/DeviceFormPage.jsx#L18) |
| I1 | čiste funkcije | [src/logic/pagination.js:5](src/logic/pagination.js#L5), [src/logic/validation.js:4](src/logic/validation.js#L4), [src/store/authReducer.js:9](src/store/authReducer.js#L9) |
| I2 | moderni JavaScript: template literal, destrukturiranje, moduli | [src/services/http.js:37](src/services/http.js#L37), [src/components/DeviceInfo.jsx:4](src/components/DeviceInfo.jsx#L4) |
| I2 | servisni sloj: `fetch` samo u servisu | [src/services/http.js:37](src/services/http.js#L37) |
| I2 | bazna adresa iz varijable okoline | [src/services/http.js:3](src/services/http.js#L3), [.env.example](.env.example) |
| I2 | REST: `GET` | [src/services/devicesService.js:4](src/services/devicesService.js#L4) |
| I2 | REST: `POST` | [src/services/devicesService.js:11](src/services/devicesService.js#L11) |
| I2 | REST: `PUT` | [src/services/devicesService.js:13](src/services/devicesService.js#L13) |
| I2 | REST: `DELETE` | [src/services/devicesService.js:15](src/services/devicesService.js#L15) |
| I2 | pet stanja: mirovanje, učitavanje, pogreška, prazan rezultat, uspjeh | [src/pages/DevicesPage.jsx:72](src/pages/DevicesPage.jsx#L72) do [76](src/pages/DevicesPage.jsx#L76) |
| I2 | pogreška: nedostupan poslužitelj | [src/services/http.js:44](src/services/http.js#L44) |
| I2 | pogreška: status 401 | [src/services/http.js:56](src/services/http.js#L56) |
| I2 | pogreška: status 5xx (razumljiva poruka) | [src/services/http.js:58](src/services/http.js#L58) |
| I2 | tehnički tekst pogreške ide u konzolu | [src/services/http.js:53](src/services/http.js#L53) |
| I3 | zajednički raspored | [src/App.jsx:14](src/App.jsx#L14), [src/components/Layout.jsx:62](src/components/Layout.jsx#L62) |
| I3 | ugniježđena ruta | [src/App.jsx:17](src/App.jsx#L17) |
| I3 | parametrizirana ruta | [src/App.jsx:19](src/App.jsx#L19) |
| I3 | obrada nepostojeće adrese | [src/App.jsx:27](src/App.jsx#L27) |
| I3 | vlastite komponente s propsima | 19 komponenata u [src/components](src/components) |
| I3 | komponenta koja prima `children` | [src/components/Alert.jsx:7](src/components/Alert.jsx#L7), [src/components/ConfirmPanel.jsx:4](src/components/ConfirmPanel.jsx#L4) |
| I3 | `key` je identifikator zapisa | [src/components/DevicesTable.jsx:34](src/components/DevicesTable.jsx#L34), [src/components/WorkOrdersTable.jsx:31](src/components/WorkOrdersTable.jsx#L31) |
| I3 | obrazac: provjera unosa na klijentu | [src/hooks/useForm.js:28](src/hooks/useForm.js#L28), [src/logic/deviceForm.js:34](src/logic/deviceForm.js#L34) |
| I3 | obrazac: pogreške poslužitelja uz polje | [src/hooks/useForm.js:44](src/hooks/useForm.js#L44), [src/components/TextField.jsx:35](src/components/TextField.jsx#L35) |
| I3 | obrazac: zaštita od dvostruke predaje | [src/hooks/useForm.js:25](src/hooks/useForm.js#L25) |
| I3 | zaštićene rute | [src/App.jsx:21](src/App.jsx#L21), [src/components/ProtectedRoute.jsx:11](src/components/ProtectedRoute.jsx#L11) |
| I3 | povratak na traženu adresu nakon prijave | [src/pages/LoginPage.jsx:10](src/pages/LoginPage.jsx#L10) |
| I3 | responzivnost (375 px) | [src/components/Layout.jsx:30](src/components/Layout.jsx#L30), [src/components/DevicesTable.jsx:16](src/components/DevicesTable.jsx#L16) |
| I3 | pristupačnost: oznaka uz svako polje | [src/components/TextField.jsx:13](src/components/TextField.jsx#L13), [src/components/SelectField.jsx:5](src/components/SelectField.jsx#L5) |
| I3 | pristupačnost: tipkovnica, `aria-sort`, `role="alert"` | [src/components/SortableHeader.jsx:7](src/components/SortableHeader.jsx#L7), [src/components/Alert.jsx:11](src/components/Alert.jsx#L11) |
| I4 | središnje stanje: Context i `useReducer` | [src/store/AuthProvider.jsx:11](src/store/AuthProvider.jsx#L11), [src/store/DevicesProvider.jsx:9](src/store/DevicesProvider.jsx#L9) |
| I4 | asinkrone radnje: u tijeku, uspjeh, neuspjeh | [src/store/DevicesProvider.jsx:17](src/store/DevicesProvider.jsx#L17), [src/store/devicesReducer.js:8](src/store/devicesReducer.js#L8) |
| I4 | izmjene prolaze kroz stanje | [src/store/DevicesProvider.jsx:27](src/store/DevicesProvider.jsx#L27) |
| I4 | perzistencija prijave | [src/services/tokenStorage.js:3](src/services/tokenStorage.js#L3), [src/store/AuthProvider.jsx:27](src/store/AuthProvider.jsx#L27) |
| I4 | istek tokena obrađen na jednom mjestu | [src/services/http.js:56](src/services/http.js#L56), [src/store/AuthProvider.jsx:15](src/store/AuthProvider.jsx#L15) |
| I4 | keširanje s poništavanjem nakon izmjene | [src/pages/DevicesPage.jsx:31](src/pages/DevicesPage.jsx#L31), [src/store/DevicesProvider.jsx:29](src/store/DevicesProvider.jsx#L29), [src/store/devicesReducer.js:15](src/store/devicesReducer.js#L15) |
| I4 | jedan izvor istine: izvedene vrijednosti se izračunavaju | [src/pages/DevicesPage.jsx:55](src/pages/DevicesPage.jsx#L55), [src/store/AuthProvider.jsx:56](src/store/AuthProvider.jsx#L56) |

## Upotreba jezičnih modela

Pri izradi projekta upotrijebljen je jezični model Claude (Anthropic), kroz alat Claude Code. Model je pisao kod komponenata, logike, servisnog sloja i središnjeg stanja, provjeravao rad aplikacije u pregledniku i napisao ovu datoteku. Rješenja su nastajala korak po korak, prema uputama projektnog zadatka.
