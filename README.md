# Dagslistan: Your Daily Driver

**English** | [Svenska](README.sv.md)

Dagslistan ("the day list") is a small web app for tyre-hotel and workshop day planning. Load a bookings export (CSV) and a storage-location export (Excel), and it matches them on registration number into a daily list you can print on A4.

Everything is processed in your browser. There is no database and no login.

> **Note:** The user interface is in **Swedish only**, and the CSV import expects Swedish booking-form text.

## Features

- Imports bookings from CSV and storage locations from Excel
- Matches them automatically on registration number (spaces, hyphens and case are ignored)
- Derives the service type from the answers in the booking form
- Date picker when the file covers several days (today is preselected if present)
- Search by registration number or customer name within the selected day
- Print view for A4 portrait, with tighter rows when a day has more than 30 bookings
- Downloadable sample files, linked at the top of the page

## Usage

1. Click **1. Bokningar (CSV)** and choose the bookings file.
2. Click **2. Lagerplatser (Excel)** and choose the storage export.
3. Pick a date, search if needed, and click **Skriv ut A4** (print).

To try it without real data, download the sample files (**Exempelfiler: CSV, Excel**). The sample bookings are dated 1 January 2030.

| Column in the app | Meaning |
| --- | --- |
| Tid | Start time |
| Regnummer | Registration number |
| Tjänst | Service |
| Lagerplats | Storage location, or `–` if none is found |
| Namn | Customer name |

## Input files

### Bookings (CSV)

The importer is built for a booking-form export, where one quoted, multi-line field holds the customer's form answers. A plain table with a separate registration-number column is **not** supported: rows without the form field are skipped.

- The first row holds the column headers. Comma, semicolon and tab separators are detected.
- UTF-8 and Windows-1252 encodings are supported.
- The form field must contain `REG nr` (or `regnummer`), followed by the registration number.
- Date and start time are separate columns **before** the form field. Dates look like `1 januari, 2030` or `2030-01-01`, times like `08:00`.
- Name comes from the `Förnamn`/`Efternamn` (or first/last name) columns, falling back to the first two columns.

The service is derived from the form sections `Däcken jag vill skifta till` (tyres to fit) and `Däcken jag skiftar från` (tyres to take off):

| Tyres to fit are stored at the workshop | Tyres taken off are to be stored | Service shown |
| --- | --- | --- |
| Yes | Yes | Skifte med förvaring (swap with storage) |
| Yes | No | Avslut (storage ends) |
| No | Yes | Nyförvaring (new storage) |
| No | No | Skifte (swap) |

### Storage locations (Excel)

- `.xlsx`, `.xls`, `.xlsm` or `.csv`; all sheets are read.
- A header row within the first 20 rows with a registration column (`Regnr`, `Regnummer`, `Registrering…` or `Reg`) and a location column (`Hyllplats`, `Lagerplats`, `Plats` or `Location`).
- Several locations for the same vehicle are listed together.

## Data and privacy

- Imported data is kept in memory only. **Reloading or closing the page clears it**, and you load the files again.
- The app writes no `localStorage`, cookies or database, and its code does not upload your files.

## Run with Docker

```sh
git clone https://github.com/Mithradien/Dagslistan---Your-daily-driver.git
cd Dagslistan---Your-daily-driver
docker compose up -d --build
```

Open <http://localhost:8085>. The image builds a static version of the app and serves it with Nginx (Alpine). No environment variables or volumes are needed. To use another port, edit `docker-compose.yml`.

## Development

You need [Bun](https://bun.sh) and a recent Node.js (20.19+ or 22.12+).

```sh
bun install
bun run dev      # development server
bun run test     # tests (Vitest)
bun run lint     # ESLint
```

Build the standalone static version (output in `dist-static/`, serve it from any web server):

```sh
bunx vite build -c vite.static.config.ts
```

`bun run build` builds the server-rendered version used by Lovable hosting. Installing dependencies requires access to `cdn.sheetjs.com`, where the `xlsx` package is downloaded from.

## Tech stack

React 19, TypeScript, Vite, TanStack Start/Router, Tailwind CSS v4, SheetJS (`xlsx`), Vitest, Docker + Nginx.

The UI lives in `src/components/Dagslistan.tsx` and the parsing in `src/lib/dagslistan.ts`. The project is connected to [Lovable](https://lovable.dev), so do not rewrite published git history.
