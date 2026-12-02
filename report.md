# LaneLock data collector

Games counted so far, by game version: 16.21: 3,412, 16.22: 163,835, 16.23: 209,650.

## Version 16.23

- 209,650 games (euw1: 74,253, kr: 77,852, na1: 57,545)
- 26,169 lane matchups seen: 4,166 with 50+ games, 1,272 with 200+, 83 with 1,000+

## Version 16.22

- 163,835 games (euw1: 57,245, kr: 57,970, na1: 48,620)
- 24,378 lane matchups seen: 3,513 with 50+ games, 916 with 200+, 54 with 1,000+

## Version 16.21

- 3,412 games (euw1: 963, kr: 470, na1: 1,979)
- 5,971 lane matchups seen: 2 with 50+ games, 0 with 200+, 0 with 1,000+

## Compared with the game's current numbers (LoLalytics, patch 26.22, Emerald+)

Matchups with 100+ of our games that the game also has: 1,753.

- Correlation: 0.43 (1.00 would be identical)
- Average difference: 3.09 win-rate points
- Same favourite in 71% of matchups that aren't close to even

Biggest disagreements among matchups with 400+ of our games (smaller samples are mostly noise):

| Lane | Matchup | Ours | Current | Our games |
|---|---|---|---|---|
| support | Milio vs Thresh | 39.5% | 49.5% | 400 |
| adc | Yunara vs Zeri | 50.2% | 42.3% | 1,234 |
| adc | Sivir vs Yunara | 45.3% | 52.8% | 492 |
| jungle | Hecarim vs Qiyana | 50.5% | 57.9% | 570 |
| adc | Corki vs Jinx | 55.1% | 47.8% | 570 |
| jungle | Cho'Gath vs Lee Sin | 47.3% | 54.2% | 465 |
| adc | Draven vs Yunara | 55.1% | 48.8% | 503 |
| mid | Galio vs Yone | 53.7% | 47.5% | 553 |
| top | Camille vs Garen | 59.6% | 53.5% | 488 |
| support | Alistar vs Sona | 52.8% | 47.0% | 496 |

## Best champions by role (16.23, regularly played picks only)

- **top:** Poppy 53.0% (2,512), Fiora 52.3% (11,013), Tryndamere 52.2% (5,434), Camille 51.8% (13,424), Darius 51.8% (10,769)
- **jungle:** Zyra 52.9% (7,003), Nidalee 52.7% (10,856), Rek'Sai 52.6% (5,872), Ivern 52.4% (3,581), Udyr 52.2% (3,834)
- **mid:** Riven 52.7% (2,272), Annie 52.7% (5,639), Vel'Koz 52.6% (2,612), Zoe 52.4% (7,049), Qiyana 51.9% (4,535)
- **adc:** Vel'Koz 55.6% (3,788), Aurelion Sol 53.8% (2,462), Hwei 53.4% (3,277), Karthus 53.3% (3,233), Swain 52.6% (3,348)
- **support:** Rell 52.3% (14,234), Alistar 52.2% (24,462), Elise 52.1% (3,596), Maokai 52.0% (4,020), Taric 51.7% (3,215)

To use this data in the game: `python3 tools/update_data.py --matchups <state>/rows-16.23.txt --source "Riot API, patch 26.23, Emerald+"`
Only do this once LaneLock has an approved production API key.
