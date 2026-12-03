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

Tämä on tarkoituksella keskeneräinen TDD-runko. Navigointi ja sijaispaneelin avaaminen toimivat; poissaolojen käsittely, sijaisen vahvistaminen ja tallennus odottavat toteutusta. `npm test` tarkistaa rungon, `npm run test:pending` näyttää keskeneräisten toimintojen aidosti punaiset testit. Tarkemmat tulokset sovelluksen README-tiedostossa.
