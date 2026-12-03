# Vuoro

Siivouspalveluiden työnjohdon minidemo. Suomenkielinen käyttöliittymä, englanninkielinen lähdekoodi ja commitit.

Sovellus on kansiossa `shift-manager/`. Katso [kehitysohje, testien tila ja rajaukset](shift-manager/README.md).

```sh
npm ci
npm run dev
npm test
npm run build
```

Juurikansion asennus asentaa myös sovelluksen riippuvuudet. Tuotantotiedostot syntyvät kansioon `shift-manager/dist/`.

Tämä on tarkoituksella keskeneräinen TDD-runko. Navigointi, sijaispaneelin avaaminen ja poissaolojen kirjaus toimivat. Poissaolo vapauttaa odottavat vuorot ja säilyttää valmistuneet. Sijaispaneeli näyttää nyt saatavuuden ja päällekkäisyyksien perusteella sopivat työntekijät työkuorman mukaan järjestettyinä. Sijaisen vahvistaminen päivittää vuoron ja tilastot. Tallennus ja demon palautus odottavat toteutusta. `npm test` tarkistaa rungon, `npm run test:pending` näyttää keskeneräisten toimintojen aidosti punaiset testit. Tarkemmat tulokset sovelluksen README-tiedostossa.
