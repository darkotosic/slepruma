# Šlep Služba Ruma na Cloudflare Pages

Zaseban javni sajt na Cloudflare Pages poddomeni, predviđen za projekat `slepruma`. Statički fajlovi su u `dist/`. Poslovni sajt `slepsluzbaruma.com` koristi sopstveni hosting.

## Podešavanje projekta

U **Workers & Pages → Create application → Pages** izaberite **Import an existing Git repository** i repozitorijum `darkotosic/slepruma`.

| Podešavanje | Vrednost |
| --- | --- |
| Project name | `slepruma` |
| Production branch | `main` |
| Framework preset | `None` |
| Build command | `exit 0` |
| Build output directory | `dist` |
| Root directory | Koren repozitorijuma |

Koristite `pages.dev` adresu koju Cloudflare dodeli projektu. Konfiguracija projekta obuhvata Git integraciju i statički hosting.

## Kontakt i pretraga

Obrazac sastavlja WhatsApp poruku u pregledaču. Podaci se prosleđuju WhatsApp-u kada posetilac izabere da otvori aplikaciju. U ovoj verziji nema analitičkih tagova.

Produkcijske stranice imaju kanonske URL-ove na `https://slepruma.pages.dev` i sitemap na `/sitemap.xml`. Cloudflare preview adrese imaju zaglavlje `X-Robots-Tag: noindex`. Stari PHP putevi otvoreni na Pages adresi preusmeravaju na odgovarajuće statičke stranice.

Provera JavaScript sintakse

```sh
node --check dist/script.js
```
