# Vuoro – työnjohdon minidemo

Vuoro auttaa siivouspalveluiden työnjohtoa reagoimaan poissaoloihin, löytämään sopivan sijaisen ja pitämään vuorojen tilanteen näkyvissä. Kaikki henkilöt ja kohteet ovat kuvitteellisia. Esimerkkipäivä on perjantai 4.12.2026.

## Käynnistys ja tarkistukset

Käytä Node.js 22.19+ ja npm 10+. Aja komennot tässä `shift-manager/`-kansiossa:

```sh
npm ci
npm run dev
npm test
npm run lint
npm run build
```

`npm test` suorittaa kaikki **49 testiä**. `npm run test:watch` seuraa muutoksia ja `npm run test:all` on koko testijoukon rinnakkaiskomento. Keskeneräisten testien erottelu ja `test:pending` on poistettu. Testejä ei ohiteta eikä niiden epäonnistumisia hyväksytä automaattisesti.

Tarkistettu 3.12.2026: 49 testiä hyväksytty, TypeScript ja tuotantokooste hyväksytty, ESLint hyväksytty. Selaimessa tarkistettiin ehdokkaiden valinta, vahvistaminen, sivun latauksen yli säilyvä varaus sekä palautuksen hyväksyminen ja peruuttaminen.

## Kokeile koko työnkulku

1. Paina **Palauta demo** ja hyväksy vahvistus. Alkutilassa on 5 vuoroa, joista 1 avoin ja 1 valmis.
2. Avaa **Työntekijät** ja paina Anna Aallon **Merkitse poissaolo**. Vahvistus kertoo vapautuvien vuorojen määrän; peruuttaminen ei muuta tietoja.
3. Hyväksy poissaolo. Anna näkyy poissaolevana. Ratapihankadun toimisto ja Koivulan koulu vapautuvat, mutta Klinikka Valon valmistunut vuoro pysyy Annalla. Avoimia vuoroja on 3.
4. Avaa **Työvuorot** ja Ratapihankadun toimiston **Etsi sijainen**. Sara ja Mika ovat sopivia. Mikan aikaisempi vuoro päättyy klo 10, joten se ei estä klo 10 alkavaa vuoroa.
5. Valitse Sara ja paina **Vahvista sijainen**. Vuoro vahvistuu, avoimien määrä laskee kahteen, paneeli sulkeutuu ja onnistumisesta ilmoitetaan suomeksi.
6. Lataa sivu uudelleen. Annan poissaolo ja Saran varaus säilyvät. Seuraavan sijaispaneelin työkuorma lasketaan päivitetystä tilanteesta.
7. **Palauta demo** palauttaa alkuperäiset työntekijät ja vuorot myös tallennukseen. Peruuttaminen säilyttää tiedot ja avoimen paneelin valinnan.

## Ajoitussäännöt

- Poissaolo vapauttaa työntekijän kaikki odottavat vuorot. Valmistuneet vuorot ja muiden työntekijöiden varaukset säilyvät.
- Sijaisehdokkaan on oltava saatavilla, eikä saman päivän varauksissa saa olla päällekkäisyyttä. Myös valmistunut työ varaa historiallisen aikavälinsä.
- Aikavälit ovat puoliavoimia: päättymishetki voi olla seuraavan vuoron alkamishetki. Eri päivien kellonajat eivät aiheuta ristiriitaa.
- Ehdokkaat järjestetään kohdepäivän varattujen minuuttien mukaan pienimmästä suurimpaan. Valmistuneet tunnit lasketaan mukaan. Tasatilanteessa järjestys määräytyy nimen mukaan.
- Tyhjä tulos näyttää suomenkielisen varoituksen ja vuoro jää avoimeksi.
- Vahvistus tarkistaa kelpoisuuden uudelleen. Tuntemattomat tunnisteet, poissaolot, päällekkäisyydet sekä valmistuneen tai jo varatun vuoron muuttaminen hylätään.
- **Etsi sijainen** näkyy vain avoimille odottaville vuoroille. Valinta yksin ei muuta varausta; käyttäjän pitää vahvistaa se.

## Tallennus ja palautus

Selain tallentaa poissaolot ja vahvistetut varaukset `localStorage`-avaimeen `vuoro:demo:v1`. Tallennus tehdään käyttäjän muutoksen yhteydessä. Pelkkä sovelluksen avaaminen ei kirjoita tallennuksen päälle.

Latauksessa tarkistetaan tietorakenne, kenttien tyypit, tunnisteiden yksilöllisyys, työntekijäviittaukset sekä päivämäärien ja kellonaikojen kelvollisuus. Puuttuva, virheellinen tai lukukelvoton tallennus palauttaa tuoreen siemendatan. Päivämäärät ja ajat koskevat saman päivän sisällä olevia vuoroja.

Jos muutosten tallentaminen estyy esimerkiksi selaimen rajoitusten tai täyden tilan vuoksi, muutos tehdään silti muistiin ja käyttöliittymä varoittaa, ettei sitä voitu tallentaa. Sivun lataaminen voi tällöin näyttää vanhan tallennetun tilanteen tai siemendatan. Myös demon palautus toimii muistissa tallennusvirheestä huolimatta. Onnistunut myöhempi tallennus poistaa varoituksen. Palautus ei tyhjennä muiden sovellusten tallennuksia.

Tiedot ovat selain- ja osoitekohtaisia: paikallinen esikatselu ja Vercel-demo käyttävät eri tallennuksia. Eri välilehtien muutoksia ei synkronoida reaaliajassa.

## Testit ja rakenne

- `src/domain/`: tyypit ja puhtaat ajoitusfunktiot; poissaolojen, kelpoisuuden, työkuorman, varausten ja tilastojen testit.
- `src/data/`: uuden kopion palauttava kuvitteellinen siemendata ja sen tarkistukset.
- `src/components/`: vuorot, työntekijät ja kontekstuaalinen sijaispaneeli.
- `src/persistence/`: tallennus, validointi ja palautus sekä virheellisten tietojen ja estyneen tallennuksen testit.
- `src/App*.test.tsx`: käyttäjän työnkulut, vahvistusten hyväksyminen ja peruuttaminen, virheviestit, fokus, tilastot ja uudelleenavaus.
- `src/App.tsx`: React-tila, tapahtumankäsittely ja tallennuksen liittäminen muutoksiin. `initialState` mahdollistaa hallitut testit.
- `src/index.css`: keskitetyt värit, välit ja typografia; `src/App.css`: asettelu.

Työ aloitettiin TDD-runkona, jossa oli 4 hyväksyttyä tarkistusta ja 18 tarkoituksella punaista sopimusta. Toiminnot toteutettiin vaiheittain testeihin nojaten ja erillisin atomisin committein. Nyt kaikki sopimukset ovat aktiivisia, ja mukaan on lisätty raja- ja virhetilanteiden testit.

FrameScoutin paikallisen projektin vaalea teema toimii pohjana: `#f5f5f5`, `#fff`, `#222`, `#666` ja `#ddd`, pyöristetyt pinnat ja kevyt rajaus. Vihreä, punainen ja meripihka on varattu tiloille. Navigointi on vaakasuuntainen ja sisältää vain työvuorot ja työntekijät.

## Julkaisu Verceliin

- Repositorion juuri Root Directory -asetuksena: `npm ci` asentaa sovelluksen `postinstall`-komennolla, `npm run build` tekee koosteen ja juuren `vercel.json` osoittaa kansioon `shift-manager/dist`.
- `shift-manager` Root Directory -asetuksena: käytä `npm ci`, `npm run build` ja tuloskansiota `dist`.
- Ympäristömuuttujia tai taustapalvelinta ei tarvita.

Paikalliset tarkistukset eivät julkaise muutoksia. GitHubiin lähettäminen ja julkaisu vaativat erillisen luvan.

Jos Macin Node vaihtelee Apple Silicon- ja Intel-tilan välillä, natiivien riippuvuuksien asennus voi puuttua käytetylle arkkitehtuurille. Käytä samaa Node-tilaa asennuksessa ja ajossa; suorita tarvittaessa `npm ci` kyseisessä terminaalissa.

## Rajaukset

Tämä on paikallinen minidemo ilman kirjautumista, palvelinta, monen käyttäjän synkronointia tai pysyvää tietokantaa. Poissaolo koskee koko aineiston odottavia vuoroja; päivämäärävälejä ei mallinneta. Matka-aikoja, yövuoroja, lepoaikoja, osaamisvaatimuksia, työehtosopimuksia ja palkkalaskentaa ei arvioida. Aikajana ja kannattavuuslaskuri jäävät tämän toteutuksen ulkopuolelle.

Alkuperäisessä repositoriossa juuren `node_modules`-tiedostoja oli jo versionhallinnassa. Niitä ei poistettu tästä työstä. Ohitustiedosto estää uusien riippuvuustiedostojen lisäämisen, mutta jo seurattujen siivous kannattaa tehdä myöhemmin omana huoltocommittinaan.
