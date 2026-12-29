# Backlog

Nápady a úkoly, které ještě čekají na data nebo na rozhodnutí.

- **Tkaní** – kategorie na mapě je hotová (žlutá `#d6b84c`), zatím jen Šumavská dílna. Další tkadleny a dílny dodá Jana.
- **Plstění** (návrh 29. 12. 2026) – na mapě pro něj není kategorie. Na webu Krásná práce jsou dvě plstířky, které zpracovávají vlnu od ovce: Ivana Langrová (Malá Bystřice) a Ira Smolková (Hradec Králové, aktuálnost neověřená). Rozhodne Jana.
- **Plemena ovcí u e-shopů** – u přízí, česanců a rouna uvádět plemeno (např. valaška, shetlandská ovce) a filtrovat podle něj, stejně jako u chovatelů na mapě.
- **Další chovatelé shetlandů** (seznam na shetlandskaovce.cz/chovatele-so/), bez webu nebo bez nabídky vlny: Farma Mrákotice (Sedlec-Prčice), Spolek Krásná Světlá (Lhota pod Hořičkami, svetlaovecka.org nejde), Farma Lysá nad Labem, Toušeňská zahrada (Lázně Toušeň, jen med). Ověřit, jestli prodávají rouno.
  - **Přehled plemenných beranů SCHOK k 31. 12. 2025** (zdroj: https://schok.cz/ovce/registr-plemeniku/ ; stažený soubor uložený mimo repozitář v projektových souborech, protože obsahuje jména, adresy a telefony soukromých chovatelů – do Atlasu z něj nic osobního bez souhlasu nedávat). 6 130 beranů, 2 141 hospodářství. Počet chovů u vlnařsky zajímavých plemen: shetlandská 16, valašská 77, šedá vřesová 82, šumavská 45, romney 96, zwartbles 160, jacob 8, ouessantská 85, romanovská 86, kerry hill 34, merinolandschaf 33. Využití: oslovit chovatele vlnařských plemen, jestli prodávají rouno, a se souhlasem je dát na mapu (jen obec).
- **Prodejci rouna (do mapy chovatelů)** – surového rouna k předení a plstění je málo, hledat dál:
  - zeptat se chovatelů, kteří už jsou na mapě, jestli rouno prodají (často ho mají, jen ne na webu),
  - výzva v Atlasu „Prodáváte rouno? Ozvěte se.“,
  - Česká asociace střihačů ovcí (FB skupina) – kdo kde stříhá a co se děje s vlnou,
  - Slovensko: OZ Naša vlna (nasavlna.sk, Zvolen), adresář textilnakniznica.sk/sk/organizacie (např. Vlna pod Tatrami), fórum ZCHOK „Predám ovčiu vlnu“,
  - neověřené tipy: bio-jehneci.cz (rubrika ovčí rouno), Ovce vřesová – včelařství (webnode, ceník z r. 2018), Klub chovatelů shetlandských ovcí.
- **Chovy beranů za SK** – najít slovenskou obdobu registru plemeníků a doplnit vrstvu Chovy beranů i za SK, jen podle obce. Zadala Jana 1. 12. 2026. Prověřeno 1. 12.: katalogy nákupních trhů ZCHOK (zchok.sk/nakupne-trhy, 5 trhů 2026) mají plemeno a název chovu, ale ne obec, a obsahují osobní údaje – nepoužitelné. Klub chovateľov pôvodnej valašky má seznam členů z 2020 (xls, zastaralý). Plemenné knihy ZCHOK veřejně nejsou. Další krok: napsat ZCHOK, jestli by dali seznam chovů s obcemi (jako SCHOK v ČR) – e-mail připraví Claude, až Jana řekne.
- **Aktuality** (na webu od 27. 12. 2026) – data v `data/aktuality.csv`, každý týden přibude aspoň jedna nová zpráva (Jana 27. 12.). Zbývá promyslet: automatické novinky v Atlasu (nové e-shopy, značky, místa, akce) a novinky u oblíbených e-shopů bez přihlašování. Odběr e-mailem až později, skladovost e-shopů nehlídat.
- **Newsletter** (27. 12. 2026) – první čtyři čísla po dvou týdnech, potom po třech, výjimečně mimořádné. Přihlášení bude v pruhu mezi Aktualitami a kalendářem, náhled je hotový. Čeká na rozesílací službu: data v EU, i pro soukromou osobu bez IČO, zdarma nebo za pár korun, s potvrzením odběru a odhlášením. VEDOS newslettery ze schránky zakazuje.
- **Další nápady 27. 12. 2026** – řádek „od vaší poslední návštěvy“. Anglická verze je zatím odložená. Instagram a odebíraný kalendář Jana vypustila, odebírat se bude jen newsletter.
- **Tipy** (27. 12. 2026) – chodí na info@atlasvlny.cz, formulář zatím není potřeba. Nápad: na konci seznamu na mapě, kalendáře a e-shopů řádek „Chybí tu něco? Poslat tip“. Tipy se samy nezveřejňují.
- **Měření a sdílení** (návrh) – měřit použití filtrů a hledání bez výsledku (bez cookies, bez jmen osob), odkaz na vyfiltrovanou mapu.
- **Vložit na web** – záložka s kódem pro vložení mapy (iframe) je od 2. 12. 2026 skrytá, Jana ji zatím nechce veřejně. Kód zůstal: pro vrácení v `index.html` smazat atribut `hidden` u sekce `#vlozit` a odkomentovat odkaz v menu. Režim `?vlozeni` dál funguje.

## Barvy, které už web používá

Barvy podle přírodních barviv, jen jako malé vzorky: chov `#879c66`, předení `#957fa8`, barvení `#5c86ad`, tkaní `#d6b84c`, obchody `#c56e60`, Ravelry `#d99560`, akce `#8dbacb`, chovy beranů `#bdbbb5`, přádelny `#9c8266`. Plochy zůstávají bílé.
