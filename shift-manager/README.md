# Vuoro – tekniset lisätiedot

[Projektin esittely ja tehtävän palautustiedot](../README.md)

Siivouspalveluiden työnjohdon minidemo. Kuvitteellinen esimerkkipäivä: **perjantai 4.12.2026**.

## Kehitys

Node.js 22.19+ ja npm 10+. Komennot tässä `shift-manager/`-kansiossa:

```sh
npm ci
npm run dev
```

| Komento | Tarkoitus |
| --- | --- |
| `npm test` | Kaikki 58 testiä |
| `npm run test:watch` | Testit muutoksia seuraten |
| `npm run test:all` | Sama koko testijoukko |
| `npm run lint` | ESLint |
| `npm run build` | TypeScript-tarkistus ja kooste kansioon `dist/` |

**Tarkistettu 3.12.2026:** 58 testiä, tuotantokooste ja ESLint hyväksytty. Ei ohitettuja testejä, hyväksyttyjä epäonnistumisia tai erillistä keskeneräisten testien komentoa. Selaimessa tarkistettiin ehdokkaiden valinta, vahvistaminen, tallennus sivun latauksen yli sekä palautuksen hyväksyminen ja peruuttaminen.

## Kokeile

| Vaihe | Odotettu tulos |
| --- | --- |
| **Palauta demo**, hyväksy | 5 vuoroa: 1 avoin, 1 valmis |
| **Työntekijät → Anna Aalto → Merkitse poissaolo** | Vahvistus näyttää vapautuvien vuorojen määrän; peruuttaminen ei muuta tietoja |
| Hyväksy poissaolo | Anna on poissa. Ratapihankadun toimisto ja Koivulan koulu vapautuvat; avoimia on 3. Klinikka Valon valmis vuoro pysyy Annalla |
| **Työvuorot → Ratapihankadun toimisto → Etsi sijainen** | Sara ja Mika ovat sopivia. Mikan klo 10 päättyvä vuoro sallii klo 10 alkavan vuoron |
| Valitse Sara, **Vahvista sijainen** | Vuoro vahvistuu, avoimia on 2, paneeli sulkeutuu ja onnistumisesta ilmoitetaan suomeksi |
| Lataa sivu uudelleen | Poissaolo ja varaus säilyvät; seuraavan ehdokaslistan työkuorma päivittyy |
| **Palauta demo** | Hyväksyminen palauttaa alkuperäiset työntekijät ja vuorot myös tallennukseen. Peruuttaminen säilyttää tiedot ja paneelin valinnan |

## Säännöt

| Toiminto | Käyttäytyminen |
| --- | --- |
| Poissaolo | Vapauttaa työntekijän kaikki odottavat vuorot. Valmistuneet ja muiden työntekijöiden varaukset säilyvät |
| Kelpoisuus | Työntekijän on oltava saatavilla ilman saman päivän päällekkäisiä varauksia. Valmistunut työ varaa historiallisen aikavälinsä |
| Vierekkäiset vuorot | Sallittuja: aikavälin loppu ei kuulu vuoroon. Eri päivien kellonajat eivät aiheuta ristiriitaa |
| Järjestys | Kohdepäivän varatut minuutit pienimmästä suurimpaan, myös valmistunut työ. Tasatilanteessa nimi |
| Ei ehdokkaita | Suomenkielinen varoitus; vuoro jää avoimeksi |
| Sijaisen valinta | **Etsi sijainen** näkyy vain avoimille odottaville vuoroille. Valinta vaatii erillisen vahvistuksen |
| Vahvistus | Tarkistaa kelpoisuuden uudelleen. Hylkää tuntemattomat tunnisteet, poissaolot, päällekkäisyydet sekä valmistuneen tai jo varatun vuoron muuttamisen |
| Onnistuminen | Päivittää vuoron ja tilastot, sulkee paneelin ja siirtää fokuksen sivun otsikkoon. Epäonnistuminen säilyttää tiedot ja näyttää suomenkielisen virheen |

## Vuoron tiedot

Vuoron rivi tai kohteen nimipainike avaa tietokortin. Näppäimistöllä kortti avataan Enterillä ja suljetaan Escapella; sulkeminen palauttaa fokuksen avaajaan. Avoimen vuoron kortista voi siirtyä sijaisvalintaan. Vain yksi paneeli näkyy kerrallaan.

Kortti näyttää nykyisen varauksen, ajan ja keston, kuvitteellisen osoitteen, palvelun, pinta-alan ja työohjeen. Kustannusarvio erottaa tuntikustannuksen, kestoon perustuvan työvoimakustannuksen, tarvikkeet, yhteissumman ja laskutusarvion. Rahat lasketaan sentteinä ja näytetään suomalaisessa muodossa, alv 0 %.

Kohdetiedot ovat erillisessä `src/data/shiftDetails.ts`-aineistossa, joten aiemmin tallennetut poissaolot ja varaukset säilyvät. Tuntemattomalle kohteelle näytetään vuoron perustiedot ja ilmoitus puuttuvista lisätiedoista.

## Tallennus

- **Paikka:** selaimen `localStorage`, avain `vuoro:demo:v1`. Tiedot ovat selain- ja osoitekohtaisia; paikallinen esikatselu ja Vercel-demo käyttävät eri tallennuksia. Ei reaaliaikaista välilehtisynkronointia.
- **Kirjoitus:** käyttäjän muutoksen yhteydessä. Pelkkä avaaminen ei kirjoita tallennuksen päälle. Palautus korvaa vain tämän demon tiedot.
- **Validointi:** tietorakenne, kenttien tyypit, yksilölliset tunnisteet, työntekijäviittaukset sekä päivämäärät ja saman päivän sisällä olevat kellonajat. Puuttuva, virheellinen tai lukukelvoton tallennus palauttaa tuoreen siemendatan.
- **Tallennusvirhe:** käyttö ja palautus toimivat muistissa, ja käyttäjää varoitetaan. Sivun lataaminen voi näyttää vanhan tallennuksen tai siemendatan. Onnistunut myöhempi tallennus poistaa varoituksen.

## Rakenne

| Sijainti | Vastuu |
| --- | --- |
| `src/domain/` | Tyypit, puhtaat ajoitusfunktiot sekä poissaolo-, kelpoisuus-, työkuorma-, varaus- ja tilastotestit |
| `src/data/` | Tuoreet siemendatakopiot, kuvitteelliset kohde- ja kustannustiedot sekä testit |
| `src/components/` | Vuorot, työntekijät, vuoron tietokortti ja kontekstuaalinen sijaispaneeli |
| `src/persistence/` | Tallennus, validointi, palautus sekä virheellisten tietojen ja estyneen tallennuksen testit |
| `src/App.tsx` | React-tila, tapahtumat ja tallennus. `initialState` mahdollistaa hallitut testit |
| `src/App*.test.tsx` | Työnkulut, hyväksyminen ja peruuttaminen, virheviestit, fokus, tilastot ja uudelleenavaus |
| `src/index.css` | Värit, välit ja typografia |
| `src/App.css` | Asettelu |

## Vercel

| Root Directory | Asennus | Kooste | Tuloskansio |
| --- | --- | --- | --- |
| Repositorion juuri | `npm ci`; `postinstall` asentaa sovelluksen riippuvuudet | `npm run build` | `dist` repositorion juuressa (`vercel.json`) |
| `shift-manager` | `npm ci` | `npm run build` | `dist` |

Ei ympäristömuuttujia tai taustapalvelinta. Paikalliset tarkistukset eivät julkaise muutoksia; GitHubiin lähettäminen ja julkaisu tehdään erillisestä luvasta.

## Rajaukset

- Kuvitteelliset henkilöt ja kohteet; ei kirjautumista, palvelinta, pysyvää tietokantaa tai monen käyttäjän synkronointia.
- Poissaolo koskee koko aineiston odottavia vuoroja. Ei poissaolon päivämäärävälejä.
- Ei matka- tai lepoaikojen, yövuorojen, osaamisvaatimusten, työehtosopimusten tai palkkojen arviointia.
- Aikajana ja kannattavuuslaskuri eivät kuulu toteutukseen.

<details>
<summary>Kehitystausta ja tekniset huomiot</summary>

- **TDD:** lähtötilanteessa 4 hyväksyttyä tarkistusta ja 18 tarkoituksella punaista sopimusta. Toiminnot toteutettiin vaiheittain atomisin committein; nyt kaikki sopimukset sekä lisätyt raja- ja virhetilanteet ovat aktiivisia.
- **Ulkoasu:** FrameScoutin vaalea paletti (`#f5f5f5`, `#fff`, `#222`, `#666`, `#ddd`), pyöristetyt pinnat ja kevyt rajaus. Vihreä, punainen ja meripihka tiloille; vaakasuunnassa vain Työvuorot ja Työntekijät.
- **Mac / Node:** käytä samaa Apple Silicon- tai Intel-tilaa asennuksessa ja ajossa. Puuttuvan natiiviriippuvuuden voi korjata ajamalla `npm ci` käytetyssä terminaalissa.
- **Versionhallinta:** juuren `node_modules`-tiedostoja oli jo seurannassa. Niitä ei poistettu; ohitustiedosto estää uudet lisäykset. Vanhojen seurattujen riippuvuuksien siivous kuuluu erilliseen huoltocommittiin.

</details>
