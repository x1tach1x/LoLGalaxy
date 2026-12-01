# LaneLock data collector

Games counted so far, by game version: 16.21: 3,412, 16.22: 163,832, 16.23: 194,852.

## Version 16.23

- 194,852 games (euw1: 68,460, kr: 72,664, na1: 53,728)
- 25,648 lane matchups seen: 3,960 with 50+ games, 1,166 with 200+, 69 with 1,000+

## Version 16.22

- 163,832 games (euw1: 57,245, kr: 57,970, na1: 48,617)
- 24,378 lane matchups seen: 3,513 with 50+ games, 916 with 200+, 54 with 1,000+

## Version 16.21

- 3,412 games (euw1: 963, kr: 470, na1: 1,979)
- 5,971 lane matchups seen: 2 with 50+ games, 0 with 200+, 0 with 1,000+

## Compared with the game's current numbers (LoLalytics, patch 26.22, Emerald+)

Matchups with 100+ of our games that the game also has: 1,695.

- Correlation: 0.42 (1.00 would be identical)
- Average difference: 3.09 win-rate points
- Same favourite in 71% of matchups that aren't close to even

Biggest disagreements among matchups with 400+ of our games (smaller samples are mostly noise):

| Lane | Matchup | Ours | Current | Our games |
|---|---|---|---|---|
| adc | Yunara vs Zeri | 50.4% | 42.3% | 1,146 |
| jungle | Hecarim vs Qiyana | 49.8% | 57.9% | 538 |
| adc | Corki vs Jinx | 55.3% | 47.8% | 526 |
| adc | Draven vs Yunara | 56.0% | 48.8% | 473 |
| jungle | Cho'Gath vs Lee Sin | 47.0% | 54.2% | 438 |
| top | Camille vs Garen | 60.5% | 53.5% | 451 |
| adc | Sivir vs Yunara | 45.8% | 52.8% | 459 |
| mid | Galio vs Yone | 53.8% | 47.5% | 513 |
| jungle | Jarvan IV vs Naafiri | 56.7% | 50.7% | 499 |
| top | Camille vs Jayce | 59.6% | 53.6% | 495 |

## Best champions by role (16.23, regularly played picks only)

- **top:** Poppy 52.8% (2,349), Tryndamere 52.1% (5,028), Fiora 52.1% (10,201), Darius 52.0% (10,028), Camille 51.9% (12,453)
- **jungle:** Nidalee 52.8% (10,161), Zyra 52.8% (6,496), Ivern 52.5% (3,338), Rek'Sai 52.4% (5,427), Shaco 52.3% (7,108)
- **mid:** Riven 53.0% (2,080), Annie 52.7% (5,223), Vel'Koz 52.7% (2,410), Zoe 52.5% (6,524), Ekko 52.1% (10,990)
- **adc:** Vel'Koz 55.3% (3,515), Aurelion Sol 53.6% (2,278), Karthus 53.4% (3,018), Hwei 53.4% (3,009), Yasuo 52.9% (4,117)
- **support:** Rell 52.4% (13,209), Alistar 52.2% (22,705), Elise 52.2% (3,337), Maokai 51.9% (3,753), Rakan 51.7% (14,527)

To use this data in the game: `python3 tools/update_data.py --matchups <state>/rows-16.23.txt --source "Riot API, patch 26.23, Emerald+"`
Only do this once LaneLock has an approved production API key.
