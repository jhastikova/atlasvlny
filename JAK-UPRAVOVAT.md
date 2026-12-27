# Jak upravovat Atlas vlny

Všechno, co je vidět na mapě a v kalendáři, je v tabulkách ve složce `data`.
Kód webu kvůli tomu nikdy měnit nemusíš.

| Soubor | Co v něm je |
|---|---|
| `data/mista.csv` | chovatelé, přadlenky, přádelny, barvíři, tkaní, obchody |
| `data/akce.csv` | kalendář akcí |
| `data/aktuality.csv` | krátké zprávy v sekci Aktuality |
| `data/eshopy.csv` | seznam e-shopů (není na mapě) |
| `data/ravelry.csv` | počty profilů na Ravelry podle obcí |

Každý řádek je jeden záznam. Údaje v řádku jsou oddělené **středníkem** `;`.
Pořadí údajů musí odpovídat prvnímu řádku (hlavičce). Prázdný údaj = dva středníky za sebou `;;`.

## Jak přidat nebo opravit záznam na GitHubu

1. Na GitHubu otevři repozitář a klikni na složku `data` a pak na soubor, třeba `akce.csv`.
2. Vpravo nahoře klikni na ikonu tužky (Edit).
3. Na konec připiš nový řádek (nejlépe zkopíruj existující řádek a přepiš ho).
4. Vpravo nahoře klikni na zelené **Commit changes…** a pak ještě jednou **Commit changes**.
5. Asi za minutu se změna ukáže na webu. Když ne, obnov stránku (Ctrl+F5).

Když se něco pokazí, nic se neztratí: GitHub si pamatuje každou předchozí verzi.

## Souřadnice místa

Na mapě Atlasu klikni na místo **pravým tlačítkem myši**. Ukáže se okénko se souřadnicemi
ve tvaru `49.21122;16.58471` a tlačítkem Zkopírovat. Vlož je do řádku na místo `lat;lon`.

## mista.csv – sloupce

- `id` – krátký jedinečný název bez mezer a diakritiky, např. `farma-u-ovecek`
- `kategorie` – `chov`, `predeni`, `pradelna` (přádelna, strojní zpracování vlny), `barveni`, `tkani`, `obchod`; víc najednou odděl čárkou: `predeni,barveni`
- `nazev`, `obec`, `adresa` (adresu vyplň jen u veřejných provozoven). U míst mimo Česko a Slovensko napiš zemi do závorky za obec, třeba `Graz (Rakousko)`, v seznamu u mapy pak budou až na konci
- `lat`, `lon` – souřadnice
- `popis` – pár vět
- `plemena` – u chovů, oddělená čárkou: `Shetlandská ovce, Valašská ovce`. Z nich se sám sestaví filtr plemen. Stejné plemeno piš vždy stejně, jinak bude ve filtru dvakrát.
- `znacky` – u obchodů značky přízí, které prodávají, oddělené čárkou: `Malabrigo, Isager, Sandnes Garn`. Z nich se sám sestaví filtr „Značka příze“. Stejnou značku piš vždy stejně (třeba `Lang Yarns`, ne jednou `LANG`), jinak bude ve filtru dvakrát.
- `oteviraci_doba` – u obchodů. Dny odděl lomítkem s mezerami ` / `, víc úseků za den čárkou:
  `po-pá 9-19 / so 10-13` nebo `út 9-12, 13-17 / st 10-17`.
  `so1 10-13` znamená jen první sobotu v měsíci.
  Mimořádný den napiš datem: `2026-12-12 9-13`, zavřeno na delší dobu: `2026-12-23..2027-01-11 zavřeno`.
  Podle toho atlas sám ukáže „Otevřeno do …“ nebo „Zavřeno, otevře …“ (vždy podle českého času).
  Když napíšeš obyčejnou větu (třeba „Mění se každý týden“), ukáže se jen ta věta bez štítku.
- `web` – odkaz na web nebo Facebook, začíná `https://`
- `zdroj` – odkud údaj máme
- `overeno` – datum ověření

## aktuality.csv – sloupce

- `id` – krátký název bez diakritiky, u každé zprávy jiný
- `datum` – kdy zpráva přibyla, např. `2026-12-27`. Nejnovější je na webu první, při stejném datu rozhoduje pořadí v souboru.
- `rubrika` – Svět, Lidé, Materiál, Tip nebo Kam
- `nadpis` – krátký, ať se vejde na dva řádky
- `text` – jedna až dvě krátké věty, nejvýš asi 100 znaků. Je vidět pořád, nadpis vede rovnou na `odkaz`. Tvrzení výrobce uvést jako „podle výrobce“.
- Zdroj je český, výjimečně anglický, a článek není starší než asi dva měsíce.
- `odkaz`, `zdroj` – adresa zdroje (povinná) a jeho název; u cizího článku i jazyk, např. `Garland, anglicky`
- `odkaz2`, `zdroj2` – původní zdroj (muzeum, instituce, pořadatel), pokud `odkaz` vede na článek o něm
- `plati_do` – nepovinné; po tomto dni zpráva sama zmizí (třeba pozvánka na festival)
- `v_atlasu` – nepovinné; když je místo nebo akce v Atlasu, zpráva na ni povede. Místo: `m-` a id z `mista.csv`, akce: `a-` a id z `akce.csv`, např. `m-textile-mountain`

Středník uvnitř textu dát jen tehdy, když je celý text v uvozovkách. Na počítači je vidět šest nejnovějších zpráv, na telefonu tři, starší se ukážou tlačítkem „Další zprávy“.

## akce.csv – sloupce

- `id`, `nazev`
- `datum_od`, `datum_do` – `2026-12-05` nebo `5. 12. 2026`; jednodenní akce má `datum_do` prázdné
- `cas` – např. `10:00–17:00`
- `misto`, `obec`, `lat`, `lon`
- `popis` – co se tam s vlnou děje
- `odkaz` – pozvánka pořadatele; `dalsi_zdroj` – nepovinný druhý zdroj
- `overeno` – datum ověření
- `pridano` – datum, kdy akce přibyla do kalendáře. Akce pak 14 dní nese štítek „Nové“. U starších akcí může zůstat prázdné.
- `typ` – druh akce, vyplnit vždy: `kurz` (kurz nebo dílna, obvykle s přihláškou), `setkani` (neformální setkání, přástky, promítání, přednáška), `vystava` (výstava s rozsahem od–do), `trh` (festival, jarmark, trhy). Na webu se ukáže jako štítek a dá se podle něj filtrovat.

Akce se po skončení samy přesunou do Archivu.

## eshopy.csv – sloupce

- `id`, `nazev`, `web` – adresa e-shopu (povinná)
- `zeme` – `CZ` nebo `SK`; `odkud` – obec nebo kraj, jen když ho prodejce sám uvádí
- `sortiment` – materiál, jedno nebo víc z: `rouno`, `cesanec`, `prize`, oddělené čárkou
- `znacky` – značky přízí, které e-shop prodává, oddělené čárkou. U tvůrců a chovatelů s vlastní přízí patří mezi značky i jejich vlastní název (např. `Vlnárska manufaktúra`), aby se podle něj dalo hledat (pište stejně jako ve sloupci `znacky` v mista.csv, např. `Sandnes Garn`, `DROPS`, `Ístex`)
- `znacky_pomucek` – značky jehlic a kolovrátků (např. `KnitPro`, `ChiaoGoo`, `addi`, `Ashford`, `Kromski`, `Louët`); kolovrátkové značky web pozná podle seznamu `KOLOVRATKY` v js/atlas.js
- `pomucky` – typy pomůcek, jedno nebo víc z: `jehlice`, `vretanka`, `kolovratky`, `cesani` (mykadla, česačky), `plsteni` (jehly a vlna na plstění), `stavy` (tkalcovské stavy a rámy)
- `typ` – `chov`, `tvurce` (přadlenky, barvířky, malí výrobci) nebo `obchod`
- `popis`
- `misto_id` – když je prodejce i na mapě, sem patří jeho `id` z mista.csv a u e-shopu se ukáže odkaz „Ukázat na mapě“
- `overeno` – datum ověření

Do seznamu patří jen specializované e-shopy s přírodními vlákny, ne galanterie s akrylem.

## ravelry.csv – sloupce

`obec;lat;lon;pocet;aktualizovano` – jen počet, nikdy jména.

## Pravidla

- Repozitář je veřejný. Piš jen údaje, které už jsou veřejné a které se smějí zveřejnit.
- Když text obsahuje středník, dej celý text do uvozovek: `"Prodej; kurzy"`.

## plemena.csv – popisy a fotky plemen

Každé plemeno ze sloupce `plemena` v mista.csv může mít v plemena.csv svůj řádek. Název musí být napsaný úplně stejně.

- `plemeno` – název, např. `Shetlandská ovce`
- `foto` – odkaz na obrázek (používáme fotky z Wikimedia Commons, které se smí volně použít s uvedením autora)
- `foto_autor`, `foto_licence`, `foto_zdroj` – kdo fotku pořídil, pod jakou licencí a odkaz na stránku fotky
- `popis` – dvě věty o plemeni a jeho vlně
- `odkaz` – kde si o plemeni přečíst víc. Používáme stránky Svazu chovatelů ovcí a koz: https://schok.cz/ovce/plemena/

Když plemeno v plemena.csv chybí, ukáže se jen jeho název bez fotky.


## Návštěvnost (GoatCounter)

Web měří návštěvnost přes GoatCounter (bez cookies, bez osobních údajů, takže není potřeba lišta se souhlasem). Skript je na konci `index.html` a kód účtu je `atlasvlny`. Statistiky jsou na https://atlasvlny.goatcounter.com po přihlášení.

Web počítá i kliknutí, jako události bez cookies. V GoatCounteru jsou v seznamu stránek a poznáš je podle začátku názvu:

- `bod: …` – někdo otevřel bod na mapě (nebo e-shop přes „Ukázat na mapě“),
- `vrstva: … – zapnuto / vypnuto` – přepnutí vrstvy nad mapou,
- `eshop: …` – proklik na web e-shopu,
- `web: …`, `zdroj: …`, `pozvánka u pořadatele: …`, `další zdroj: …` – proklik z detailu bodu nebo z kalendáře akcí,
- `odkaz: doména` – jiný odkaz ven.

Jména soukromých osob se do událostí neposílají: část názvu, která začíná křestním jménem (např. „– Jana Nováková“ nebo „(Iva)“), se vynechá. Seznam jmen je v `js/atlas.js` (KRESTNI). Když přibude záznam s jménem, které tam chybí, doplň ho.

## Vyhledávače (Google Search Console)

Web má `robots.txt` (povoluje procházení a odkazuje na sitemapu) a `sitemap.xml` (atlas je jedna stránka, takže obsahuje jen https://atlasvlny.cz/). Sitemapu odešlete v Search Console v sekci Sitemapy jako `sitemap.xml`. Web je otevřený vyhledávačům (v `index.html` není žádný `noindex`). Po větší změně můžete v Search Console přes Kontrolu URL požádat o novou indexaci https://atlasvlny.cz/.
