# Papagayo — predlog spletne strani

Brezplačen prvi predlog spletne strani za **Papagayo Cocktail Bar & Choco**, Gosposka ulica 6, 2000 Maribor.

**Predogled:** <https://mikey-dev404.github.io/kavarna-papagayo/>  
**Predstavitev (PDF):** [Papagayo-predstavitev.pdf](Papagayo-predstavitev.pdf)

![Domača stran Papagayo](docs/hero.jpg)

| Meni | Noč |
| --- | --- |
| ![Meni](docs/menu.jpg) | ![Noč](docs/night.jpg) |

| Mobilna izkušnja | Obisk |
| --- | --- |
| ![Mobilna izkušnja](docs/mobile.jpg) | ![Obisk](docs/obisk.jpg) |

> **To je predlog, ne uradna stran lokala.** Fotografije so iz javnih virov (Google Maps, MyNight/Facebook) in prikazujejo lokal; pred objavo je treba potrditi avtorstvo in jih po možnosti zamenjati z originali naročnika. Podatke o obratovanju, družbenih omrežjih in meniju je pred objavo treba potrditi.

## Kaj je v predlogu

- Enostranska, odzivna predstavitvena stran v slovenščini.
- Vizualna smer: papirnata osnova, globoka zelena in **električna modra, izvzeta iz neona**; pink in lime kot začimbi, poševni loki, offset sence in stickerji.
- Zgodba “kava čez dan, koktajli zvečer, čokolada vedno”.
- Kratek pregled ponudbe: kava, koktajli, hrana, sladice.
- Nočni utrip lokala z obstoječo neonsko fotografijo.
- Galerija s povečavo, mobilna navigacija in hitri klic.
- Dinamičen status odprtja/zaprtja glede na delovni čas.
- Brez obrazcev in brez sledenja: rezervacije potekajo po telefonu in prek Instagrama/Facebooka.
- `noindex` in `robots.txt` — predloga se ne indeksira.

## Podatki in viri

Podatki so zbrani iz javno dostopnih virov (27. 11. 2026):

- **Naslov:** Gosposka ulica 6, 2000 Maribor.
- **Telefon:** 040 778 800.
- **Ponudba:** kava in topli napitki, prigrizki, brezalkoholne pijače, vino, pivo, žgane pijače, koktajli, mehiške jedi, piedine, burgerji, testenine in rižote, solate, vegetarijanske jedi in sladice.
- **Delovni čas (Malcajt):** pon–čet 07.00–23.00, pet 07.00–03.00, sob 09.00–01.00, ned zaprto.
- **Facebook:** <https://www.facebook.com/PapagayoMaribor/>
- **Instagram:** <https://www.instagram.com/papagayoandchoco/> *(ročaj je treba potrditi)*

Viri:

- <https://www.malcajt.com/podravska/maribor/papagayo-bar.html>
- <https://toplocalplaces.com/slovenia/maribor/pub/papagayo-cocktail-bar-c-h-o-c-o/989045377792202>
- <https://mynight.media.si/venue/papagayo-bar/>
- <https://www.facebook.com/PapagayoMaribor/>

### Pred objavo potrditi

1. **Delovni čas** — javni viri se ne ujemajo glede nedelje in zaprtja ob sobotah; uporabljen je podatek Malcajta.
2. **Instagram ročaj** — `@papagayoandchoco` je predlog na podlagi javnih omemb; povezavo potrditi.
3. **Meni in cene** — stran prikazuje kategorije, ne izmišljenih jedi ali cen.
4. **Fotografije** — potrditi avtorstvo in pravice za fotografije iz javnih virov; po možnosti uporabiti originale naročnika.
5. **Pravni podatki** — v tem predlogu ni matične številke, davčne številke ali uradnega naziva podjetja.

## Zagon

Brez gradnje in brez odvisnosti:

```bash
cd kavarna-papagayo
python3 -m http.server 4322
```

Odprite <http://127.0.0.1:4322/>.

## Struktura

```text
kavarna-papagayo/
├── index.html
├── 404.html
├── assets/
│   ├── css/fonts.css, style.css
│   ├── js/main.js
│   ├── fonts/                  # Bricolage Grotesque, DM Sans, Instrument Serif + OFL
│   └── img/                    # mark, fotografije, OG
├── docs/                       # predstavitev in obrazložitve
├── robots.txt
├── site.webmanifest
├── .nojekyll
└── README.md
```

## Pred objavo

- Odstraniti `noindex` in `robots.txt` ter dodati `sitemap.xml`.
- Zamenjati fotografije in potrditi meni.
- Povezati pravi Instagram/Facebook in preveriti delovni čas.
- Postaviti na domeno (npr. `papagayo.si`) in po potrebi preusmeriti staro `.si` ali socialne povezave.
- Po potrebi dodati rezervacijski obrazec z ustrezno e-pošto; zdaj je rezervacija telefonska.

## Fotografije in licence

- Fotografije lokala: javni viri Google Maps in MyNight/Facebook. Podrobnosti: [`docs/image-credits.md`](docs/image-credits.md).
- Pisave: SIL Open Font License; datoteke v `assets/fonts/`.

## Lastništvo

Koda predloga je last avtorja; ime Papagayo, neonska fotografija in blagovna podoba lokala ostajajo last naročnika. Predaja in pravice se uredijo s pogodbo.
