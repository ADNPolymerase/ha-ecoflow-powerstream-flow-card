<p align="center">
  <img src="https://brands.home-assistant.io/ecoflow_cloud/logo.png" alt="EcoFlow" height="80">
</p>

# EcoFlow PowerStream Flow Card

<a href="https://github.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/blob/main/README.md"><img src="https://raw.githubusercontent.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/main/docs/lang-en.svg" alt="Read in English" height="60"></a>

[![hacs_badge](https://img.shields.io/badge/HACS-Default-blue.svg)](https://github.com/hacs/default)
[![GitHub Release](https://img.shields.io/github/v/release/ADNPolymerase/ha-ecoflow-powerstream-flow-card?sort=semver)](https://github.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/releases)
[![HACS Action](https://github.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/actions/workflows/hacs.yml/badge.svg)](https://github.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/actions/workflows/hacs.yml)
[![Tests](https://github.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/actions/workflows/test.yml/badge.svg)](https://github.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/actions/workflows/test.yml)
[![HA Version](https://img.shields.io/badge/Home%20Assistant-2024.1%2B-blue.svg)](https://www.home-assistant.io)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/blob/main/LICENSE)
[![Buy Me A Coffee](https://img.shields.io/badge/Buy%20Me%20A%20Coffee-support-yellow.svg?logo=buy-me-a-coffee)](https://buymeacoffee.com/adnpolymerase)

<a href="https://buymeacoffee.com/adnpolymerase" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-orange.png" alt="Buy Me A Coffee" height="60"></a>
<a href="https://adnpolymerase.github.io/HA/" target="_blank"><img src="https://raw.githubusercontent.com/ADNPolymerase/HA/main/assets/site-button.svg" alt="Lien vers mon github.io pour mes autres projets" height="60"></a>

Multilingue (6 langues : EN, FR, DE, ES, IT, NL — détectées depuis Home Assistant).

Une card de flux animée pour une chaîne **PowerStream + batterie EcoFlow**, dessinée telle qu'elle
est réellement câblée — pas comme une maison avec un compteur.

![EcoFlow PowerStream Flow Card](https://raw.githubusercontent.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/main/docs/screenshot.fr.png)

## Pourquoi encore une card de flux

Toutes les cards de flux partent de la même image : `réseau ↔ onduleur ↔ batterie ↔ maison`, avec
un capteur de consommation maison et un compteur bidirectionnel. Une installation plug-and-play
n'a ni l'un ni l'autre. Le PowerStream injecte **derrière** le compteur, donc il n'y a rien à
mesurer, et la batterie est chargée **par le MPPT de l'onduleur lui-même**, pas par le réseau à
travers lui.

Cette card dessine la vraie topologie :

```
  ☀ Solaire ────→ [PowerStream] ────→ 🏠 Maison (injecté)
                        ↕
  ⚡ Réseau  ────→ [ Batterie  ] ────→ 🔌 Sorties
```

Deux rangées, cinq flux, et un seul est bidirectionnel : la liaison onduleur ↔ batterie. Aucun
capteur que vous n'avez pas n'est exigé.

### Et avec un STREAM

Un STREAM n'est pas une PowerStream : l'onduleur **et** la batterie sont dans le même boîtier, il
se recharge sur la prise murale, et une seconde station peut lui être couplée en CA par un
micro-onduleur branché sur une de ses prises. Les mêmes deux rangées suffisent, à condition que le
nœud onduleur porte sa propre charge :

```
  ☀ Solaire ────→ [STREAM Ultra 64 %] ←───→ 🏠 Maison / secteur
                           ↑
                    [ PowerStream ]
                           ↑
  ⚡ Réseau  ────→ [  Station 68 %   ] ────→ 🔌 Sorties
```

`inverter_device: stream_ultra` dessine le boîtier et y affiche sa charge. La liaison vers la
maison devient bidirectionnelle dès que le capteur de sortie est signé : négatif, c'est le secteur
qui alimente l'onduleur, et la flèche se retourne.

## Fonctionnalités

- **La vraie chaîne, pas un gabarit** : strings solaires → onduleur → maison en haut, charge
  réseau → batterie → sorties AC/USB/DC de la station en bas.
- **Un seul capteur signé pilote la liaison batterie** : négatif charge la batterie, positif
  alimente l'onduleur, et la flèche change de sens et de couleur avec lui. `battery_invert: true`
  si votre intégration signe dans l'autre sens.
- **Les appareils, dessinés** : le PowerStream en boîtier alu avec une **LED d'état qui reprend le
  code couleur du manuel**, et la station avec son état de charge en direct sur son propre écran.
  SVG original — il suit le thème et se met à l'échelle. `device_style: icon` remet des icônes
  simples.
- **Le sens n'est jamais ambigu** : le flux lui-même est fait de pointes de flèche qui défilent le
  long de la ligne, chacune orientée pour la suivre. Une capture figée — ou un navigateur en
  `prefers-reduced-motion`, qui les fige sur place — se lit exactement comme l'animation.
  `flow_style: dashes` remet les tirets classiques, avec une pointe de flèche en bout de course
  pour garder le sens lisible.
- **L'animation porte l'ordre de grandeur** : la vitesse des tirets suit la puissance rapportée à
  `rated_power`, donc un coup d'œil suffit pour distinguer 80 W de 700 W. Respecte
  `prefers-reduced-motion`.
- **Consommateurs maison** : listez vos prises mesurées dans `home_consumers`, elles apparaissent en
  pastilles reliées au nœud Maison, chacune avec sa branche. La branche ne s'anime que si l'onduleur
  injecte réellement — une charge qui tourne sur le réseau affiche quand même ses watts, sur un
  trait statique, parce que prétendre que l'injection l'alimente serait faux.
- **Marge de l'onduleur** : en mode icônes, le nœud onduleur affiche la part du plafond utilisée,
  pas une troisième copie du chiffre déjà présent sur la flèche et sur le nœud maison.
- **Niveau et état sont dissociés** : l'anneau (ou l'écran) est coloré par l'état de charge —
  rouge, ambre, vert — tandis que le nœud suit charge / décharge / repos. Une batterie pleine à
  l'arrêt ne doit pas se lire comme « inactive ».
- **Les branches inactives s'estompent** au lieu de disparaître : la mise en page ne saute jamais.
- **Sorties additionnées** : listez les capteurs de sortie de la station, la card fait la somme.
  Attention au capteur « total out » du constructeur — sur un DELTA Pro il **inclut** la décharge
  vers le PowerStream et provoquerait un double comptage.
- **Détection automatique** : l'éditeur trouve les capteurs PowerStream et station par leur nom et
  propose un bouton pour tout remplir.
- Éditeur HA natif (sélecteurs d'entités) + contrôle YAML complet.

Fonctionne avec toute intégration exposant ces capteurs — écrite contre
[tolwi/hassio-ecoflow-cloud](https://github.com/tolwi/hassio-ecoflow-cloud).

La station dessinée suit le langage visuel de la gamme DELTA (capot argent avec poignée, écran,
panneau 2×2 de prises). Elle représente la famille DELTA plutôt qu'un modèle précis ; utilisez
`device_style: icon` si vous préférez éviter un dessin qui n'est pas votre appareil.

## Installation (HACS)

Disponible directement dans HACS, aucun dépôt personnalisé n'est nécessaire.

1. Ouvrir **HACS**, chercher **EcoFlow PowerStream Flow Card** et l'installer
2. Rafraîchir le navigateur sans cache (Ctrl+Maj+R / Cmd+Maj+R)

Si la recherche ne trouve rien, c'est que HACS n'a pas encore rafraîchi sa liste. L'ajouter en dépôt personnalisé : HACS → trois points → **Dépôts personnalisés** → ajouter `https://github.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card` en catégorie **Tableau de bord**.

Alternative manuelle : copier `ecoflow-powerstream-flow-card.js` depuis la [dernière release](https://github.com/ADNPolymerase/ha-ecoflow-powerstream-flow-card/releases) dans `config/www/`, puis ajouter `/local/ecoflow-powerstream-flow-card.js` comme ressource module JavaScript.

## Utilisation

Ajoutez la card depuis l'interface (cherchez « EcoFlow ») — les capteurs sont détectés
automatiquement et l'éditeur propose de compléter ce qui manque. Ou en YAML :

```yaml
type: custom:ecoflow-powerstream-flow-card
solar_entity: sensor.powerstream_solar_total
solar_1_entity: sensor.powerstream_solar_1_watts
solar_2_entity: sensor.powerstream_solar_2_watts
inverter_entity: sensor.powerstream_inverter_output_watts
battery_power_entity: sensor.powerstream_battery_input_watts
soc_entity: sensor.delta_pro_battery_level
grid_entity: sensor.delta_pro_ac_in_power
smart_plug_entity: sensor.powerstream_smart_plug_loads
output_entities:
  - sensor.delta_pro_ac_out_power
  - sensor.delta_pro_dc_out_power
home_consumers:
  - sensor.prise_frigo_atelier_power
rated_power: 800
```

Pour une chaîne STREAM, avec les panneaux sur le STREAM et une seconde station couplée en CA :

```yaml
type: custom:ecoflow-powerstream-flow-card
inverter_device: stream_ultra
solar_entity: sensor.stream_ultra_power_pv_sum
inverter_entity: sensor.stream_ultra_power_ac
inverter_soc_entity: sensor.stream_ultra_power_battery_soc
inverter_battery_power_entity: sensor.stream_ultra_power_battery
inverter_energy_entity: sensor.stream_ultra_stored_energy
solar_1_entity: sensor.stream_ultra_power_pv_1
solar_2_entity: sensor.stream_ultra_power_pv_2
solar_3_entity: sensor.stream_ultra_power_pv_3
solar_4_entity: sensor.stream_ultra_power_pv_4
battery_power_entity: sensor.powerstream_battery_input_watts
battery_through_entity: sensor.powerstream_inverter_output_watts
soc_entity: sensor.delta_pro_battery_level
grid_entity: sensor.delta_pro_ac_in_power
rated_power: 800
```


| Option | Défaut | Description |
|---|---|---|
| `solar_entity` | auto | Puissance solaire totale entrant dans le MPPT de l'onduleur |
| `solar_1_entity` / `solar_2_entity` | auto | Puissance par string, affichée sous le nœud solaire |
| `solar_3_entity` / `solar_4_entity` | auto | Les 3e et 4e entrées MPPT d'un STREAM Ultra. Une string qui ne remonte rien est laissée de côté au lieu d'afficher un tiret, donc les quatre peuvent être déclarées avant d'être câblées |
| `inverter_entity` | auto | Sortie de l'onduleur injectée dans la maison |
| `rated_power` | `800` | Plafond de l'onduleur en W — cadre l'animation et le calcul de marge |
| `inverter_device` | `powerstream` | Dessin du nœud onduleur : `powerstream`, `stream_ultra` ou `icon` |
| `inverter_invert` | `false` | Inverser le signe de `inverter_entity` |
| `inverter_soc_entity` | auto | Charge de la batterie intégrée à l'onduleur : un STREAM en a une, pas une PowerStream |
| `inverter_battery_power_entity` | auto | Puissance **signée** de cette batterie intégrée : positif = charge |
| `inverter_battery_invert` | `false` | Inverser cette convention de signe |
| `inverter_energy_entity` | auto | Énergie stockée dans la batterie intégrée, ajoutée au sous-titre de l'onduleur |
| `house_grid_entity` | — | Compteur général de la maison, **signé** : positif = soutiré, négatif = injecté |
| `house_grid_invert` | `false` | Inverser cette convention de signe |
| `battery_power_entity` | auto | Puissance batterie **signée** : négatif = charge, positif = décharge |
| `battery_invert` | `false` | Inverser cette convention de signe |
| `battery_through_name` | `PowerStream` | Nom du micro-onduleur que la 2ᵉ batterie traverse pour atteindre l'onduleur |
| `battery_through_entity` | auto | Sa puissance de sortie CA. Dès que l'une des deux clés est posée, la liaison verticale est coupée en deux |
| `soc_entity` | auto | État de charge de la batterie (%) |
| `grid_entity` | auto | Puissance de charge AC tirée du réseau |
| `home_consumers` | — | Charges maison mesurées, en pastilles reliées au nœud Maison (6 max). Entity ids, ou `{entity, name}` |
| `smart_plug_entity` | auto | Charges des Smart Plug — pilote l'état LED vert respiration |
| `output_entities` | auto | Capteurs de sortie, additionnés pour le nœud sorties |
| `outputs_entity` | — | Un capteur déjà totalisé à la place de la liste ci-dessus |
| `flow_style` | `arrows` | `arrows` pour des pointes de flèche qui défilent, `dashes` pour des tirets |
| `device_style` | `device` | `device` dessine les appareils, `icon` met des icônes |
| `animate` | `true` | Animer les flux |
| `show_strings` | `true` | Détailler chaque string sous le nœud solaire |
| `dim_inactive` | `true` | Estomper les branches sans puissance |
| `clickable` | `true` | Ouvrir more-info au clic sur un nœud |
| `decimals` | `0` | Décimales sur les valeurs en watts |
| `title` | — | En-tête de la card |
| `language` | `auto` | `auto`, `en`, `fr`, `de`, `es`, `it`, `nl` |

## LED d'état

Le PowerStream dessiné reprend le code couleur du
[manuel d'utilisation PowerStream](https://websiteoss.ecoflow.com/cms/upload/2024/6/17/Micro-onduleur%20EcoFlow%20PowerStream%20Manuel%20d%E2%80%99utilisation%20V1.3%20(FR)_1718609693578.pdf),
pour les états que Home Assistant peut réellement voir :

| LED | Signification | Déduite de |
|---|---|---|
| 🟢 Vert, respiration | Sortie CA, électricité envoyée vers des Smart Plug | `inverter_entity` > 0 et `smart_plug_entity` > 0 |
| 🟢 Vert, fixe | Sortie CA, rien vers les Smart Plug | `inverter_entity` > 0 |
| 🟣 Violet | Entrée PV et/ou centrale en charge, pas de sortie CA | `inverter_entity` = 0, solaire entrant ou batterie en charge |
| ⚪ Blanc, fixe | Sous tension, aucune sortie d'énergie | tout à 0 |
| ⚫ Gris | Capteurs indisponibles | — |

Les trois états restants du manuel — **bleu clignotant** (appairage), **jaune** (avertissement) et
**rouge** (erreur) — ne sont pas exposés en capteurs par l'intégration : la card ne les affiche
donc jamais plutôt que de les deviner. Une card qui afficherait « pas d'erreur » sans pouvoir le
vérifier serait pire qu'une card qui se tait.

## Convention de signe

La card a besoin d'exactement un capteur signé pour la liaison batterie. Sur
`tolwi/hassio-ecoflow-cloud`, `sensor.powerstream_battery_input_watts` est mesuré du point de vue
de l'onduleur :

- **négatif** — l'onduleur charge la batterie (jusqu'à `-600 W` sur une consigne stockage 600 W)
- **positif** — la batterie alimente l'onduleur (jusqu'à `+200 W` sur une consigne supply 200 W)

Si votre capteur va dans l'autre sens, mettez `battery_invert: true` plutôt que de fabriquer un
template.

Un STREAM compte deux capteurs signés de plus, et ils ne suivent pas la même convention :

- `inverter_battery_power_entity` : **positif** = la batterie intégrée se charge, l'inverse de
  l'entrée CC de la PowerStream. `inverter_battery_invert: true` si votre modèle fait le contraire.
- `inverter_entity` : **négatif** = le secteur alimente l'onduleur, par exemple quand il recharge
  sa batterie sur la prise. La flèche se retourne et prend la couleur réseau.

⚠️ Sur un STREAM lu par `tolwi/hassio-ecoflow-cloud`, les capteurs n'ont pas tous la même cadence :
`power_pv_sum`, `power_battery` et `power_battery_soc` arrivent toutes les 5 secondes, alors que
`power_ac`, `in_power` et `out_power` ne bougent qu'une fois par minute. Les flux issus des deux
familles ne tombent donc pas d'accord à la seconde près : c'est la source, pas la card.

## Licence

MIT. Les dessins des appareils sont des illustrations SVG originales ; EcoFlow, PowerStream et
DELTA sont des marques d'EcoFlow, citées uniquement pour désigner le matériel pris en charge.
