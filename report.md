# LaneLock data collector

Games counted so far, by game version: 16.21: 3,412, 16.22: 163,728, 16.23: 152,452.

## Version 16.23

- 152,452 games (euw1: 53,418, kr: 57,370, na1: 41,664)
- 23,885 lane matchups seen: 3,384 with 50+ games, 853 with 200+, 44 with 1,000+

## Version 16.22

- 163,728 games (euw1: 57,212, kr: 57,947, na1: 48,569)
- 24,375 lane matchups seen: 3,510 with 50+ games, 915 with 200+, 54 with 1,000+

## Version 16.21

- 3,412 games (euw1: 963, kr: 470, na1: 1,979)
- 5,971 lane matchups seen: 2 with 50+ games, 0 with 200+, 0 with 1,000+

## Compared with the game's current numbers (LoLalytics, patch 26.22, Emerald+)

Matchups with 100+ of our games that the game also has: 1,441.

- Correlation: 0.40 (1.00 would be identical)
- Average difference: 3.24 win-rate points
- Same favourite in 70% of matchups that aren't close to even

Biggest disagreements among matchups with 400+ of our games (smaller samples are mostly noise):

| Lane | Matchup | Ours | Current | Our games |
|---|---|---|---|---|
| adc | Yunara vs Zeri | 50.4% | 42.3% | 907 |
| adc | Corki vs Jinx | 55.6% | 47.8% | 417 |
| jungle | Hecarim vs Qiyana | 50.2% | 57.9% | 452 |
| top | Jax vs Olaf | 55.3% | 48.6% | 552 |
| adc | Corki vs Xayah | 52.5% | 45.9% | 813 |
| mid | Ahri vs Syndra | 57.7% | 51.2% | 737 |
| mid | Galio vs Yone | 53.6% | 47.5% | 401 |
| support | Nautilus vs Seraphine | 53.8% | 47.7% | 485 |
| support | Karma vs Leona | 41.8% | 47.8% | 438 |
| adc | Ezreal vs Jinx | 52.1% | 46.1% | 846 |

## Best champions by role (16.23, regularly played picks only)

- **top:** Poppy 52.5% (1,835), Warwick 52.3% (2,046), Fiora 52.3% (8,020), Camille 52.2% (9,679), Tryndamere 51.8% (3,912)
- **jungle:** Nidalee 52.8% (8,070), Udyr 52.6% (2,700), Shaco 52.4% (5,526), Zyra 52.4% (5,073), Ivern 52.2% (2,611)
- **mid:** Vel'Koz 53.2% (1,896), Annie 52.9% (4,040), Zoe 52.8% (5,119), Riven 52.0% (1,561), Ekko 52.0% (8,484)
- **adc:** Vel'Koz 56.3% (2,693), Hwei 53.4% (2,296), Yasuo 53.2% (3,263), Aurelion Sol 53.0% (1,727), Karthus 53.0% (2,383)
- **support:** Elise 52.5% (2,543), Alistar 52.4% (17,705), Galio 52.3% (2,403), Rell 52.2% (10,384), Maokai 51.7% (2,934)

To use this data in the game: `python3 tools/update_data.py --matchups <state>/rows-16.23.txt --source "Riot API, patch 26.23, Emerald+"`
Only do this once LaneLock has an approved production API key.
