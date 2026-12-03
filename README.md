# Vuoro

Siivouspalveluiden työnjohdon minidemo: poissaolojen kirjaus, sopivien sijaisten löytäminen ja vuorojen vahvistaminen. Suomenkielinen käyttöliittymä, englanninkielinen lähdekoodi ja commitit.

Sovellus on kansiossa `shift-manager/`. Katso [käyttöohje, testit ja rajaukset](shift-manager/README.md).

```sh
npm ci
npm run dev
npm test
npm run lint
npm run build
```

Juurikansion asennus asentaa myös sovelluksen riippuvuudet. Tuotantotiedostot syntyvät kansioon `shift-manager/dist/`.

Poissaolot ja sijaisvaraukset tallennetaan samaan selaimeen ja palautetaan sivun lataamisen jälkeen. **Palauta demo** palauttaa kuvitteellisen alkutilan vahvistuksen jälkeen. Tallennuksen epäonnistumisesta näytetään varoitus; sovellusta voi silti käyttää sivun muistissa.

Kaikki **49 testiä** ovat aktiivisia ja läpäisevät. `npm test` suorittaa koko testijoukon; erillistä keskeneräisten testien komentoa ei enää ole. Tuotantokooste ja ESLint läpäisevät.
