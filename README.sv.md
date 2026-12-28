# Dagslistan: Your Daily Driver

[English](README.md) | **Svenska**

Dagslistan är ett litet webbverktyg för dagsplanering på däckhotell och verkstad. Läs in en bokningsexport (CSV) och en export med lagerplatser (Excel), så matchas de på registreringsnummer till en dagslista som kan skrivas ut på A4.

Allt bearbetas i webbläsaren. Det finns ingen databas och ingen inloggning.

Gränssnittet är på svenska.

## Funktioner

- Importerar bokningar från CSV och lagerplatser från Excel
- Matchar dem automatiskt på registreringsnummer (mellanslag, bindestreck och versaler spelar ingen roll)
- Tolkar tjänsten utifrån svaren i bokningsformuläret
- Datumväljare när filen innehåller flera dagar (dagens datum väljs om det finns)
- Sök på registreringsnummer eller kundnamn inom vald dag
- Utskriftsvy för stående A4, med tätare rader när dagen har fler än 30 bokningar
- Exempelfiler att ladda ner, länkade överst på sidan

## Så använder du den

1. Klicka på **1. Bokningar (CSV)** och välj bokningsfilen.
2. Klicka på **2. Lagerplatser (Excel)** och välj lagerexporten.
3. Välj datum, sök vid behov och klicka på **Skriv ut A4**.

Vill du testa utan riktiga uppgifter kan du ladda ner **Exempelfiler: CSV, Excel**. Exempelbokningarna är daterade 1 januari 2030.

Listan har kolumnerna **Tid**, **Regnummer**, **Tjänst**, **Lagerplats** (`–` om ingen hittas) och **Namn**.

## Indatafiler

### Bokningar (CSV)

Importen är byggd för en export från ett bokningsformulär, där ett citerat fält med flera rader innehåller kundens svar. En enkel tabell med en egen kolumn för regnummer stöds **inte**: rader utan formulärfältet hoppas över.

- Första raden innehåller rubriker. Komma, semikolon och tabb känns igen som avgränsare.
- UTF-8 och Windows-1252 stöds.
- Formulärfältet måste innehålla `REG nr` (eller `regnummer`) följt av registreringsnumret.
- Datum och starttid är egna kolumner **före** formulärfältet. Datum skrivs `1 januari, 2030` eller `2030-01-01`, tider `08:00`.
- Namnet hämtas från kolumnerna `Förnamn`/`Efternamn`, annars från de två första kolumnerna.

Tjänsten tolkas från formulärdelarna `Däcken jag vill skifta till` och `Däcken jag skiftar från`:

| Däcken som ska på finns hos verkstaden | Däcken som tas av ska förvaras | Tjänst som visas |
| --- | --- | --- |
| Ja | Ja | Skifte med förvaring |
| Ja | Nej | Avslut |
| Nej | Ja | Nyförvaring |
| Nej | Nej | Skifte |

### Lagerplatser (Excel)

- `.xlsx`, `.xls`, `.xlsm` eller `.csv`; alla blad läses.
- En rubrikrad bland de 20 första raderna med en kolumn för registreringsnummer (`Regnr`, `Regnummer`, `Registrering…` eller `Reg`) och en för plats (`Hyllplats`, `Lagerplats`, `Plats` eller `Location`).
- Flera platser för samma fordon visas tillsammans.

## Datalagring och integritet

- Inlästa uppgifter finns bara i minnet. **Laddar du om eller stänger sidan försvinner de**, och filerna får läsas in igen.
- Appen skriver inget till `localStorage`, kakor eller databas, och koden laddar inte upp dina filer.

## Kör med Docker

```sh
git clone https://github.com/Mithradien/Dagslistan---Your-daily-driver.git
cd Dagslistan---Your-daily-driver
docker compose up -d --build
```

Öppna <http://localhost:8085>. Imagen bygger en statisk version av appen och serverar den med Nginx (Alpine). Inga miljövariabler eller volymer behövs. Vill du använda en annan port ändrar du i `docker-compose.yml`.

## Utveckling

Du behöver [Bun](https://bun.sh) och en aktuell Node.js (20.19+ eller 22.12+).

```sh
bun install
bun run dev      # utvecklingsserver
bun run test     # tester (Vitest)
bun run lint     # ESLint
```

Bygg den fristående statiska versionen (hamnar i `dist-static/` och kan serveras från valfri webbserver):

```sh
bunx vite build -c vite.static.config.ts
```

`bun run build` bygger den serverrenderade versionen som används av Lovables hosting. Installationen kräver åtkomst till `cdn.sheetjs.com`, där paketet `xlsx` hämtas.

## Teknik

React 19, TypeScript, Vite, TanStack Start/Router, Tailwind CSS v4, SheetJS (`xlsx`), Vitest, Docker + Nginx.

Gränssnittet finns i `src/components/Dagslistan.tsx` och tolkningen av filerna i `src/lib/dagslistan.ts`. Projektet är kopplat till [Lovable](https://lovable.dev), så skriv inte om publicerad git-historik.
