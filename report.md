# LaneLock data collector

Games counted so far, by game version: 16.21: 3,412, 16.22: 163,774, 16.23: 160,906.

## Version 16.23

- 160,906 games (euw1: 56,783, kr: 60,364, na1: 43,759)
- 24,270 lane matchups seen: 3,510 with 50+ games, 913 with 200+, 50 with 1,000+

## Version 16.22

- 163,774 games (euw1: 57,227, kr: 57,952, na1: 48,595)
- 24,377 lane matchups seen: 3,511 with 50+ games, 915 with 200+, 54 with 1,000+

## Version 16.21

- 3,412 games (euw1: 963, kr: 470, na1: 1,979)
- 5,971 lane matchups seen: 2 with 50+ games, 0 with 200+, 0 with 1,000+

## Compared with the game's current numbers (LoLalytics, patch 26.22, Emerald+)

Matchups with 100+ of our games that the game also has: 1,508.

- Correlation: 0.40 (1.00 would be identical)
- Average difference: 3.21 win-rate points
- Same favourite in 69% of matchups that aren't close to even

Biggest disagreements among matchups with 400+ of our games (smaller samples are mostly noise):

| Lane | Matchup | Ours | Current | Our games |
|---|---|---|---|---|
| adc | Yunara vs Zeri | 50.6% | 42.3% | 957 |
| adc | Corki vs Jinx | 55.8% | 47.8% | 441 |
| jungle | Hecarim vs Qiyana | 50.1% | 57.9% | 465 |
| mid | Ahri vs Syndra | 57.9% | 51.2% | 786 |
| mid | Galio vs Yone | 53.9% | 47.5% | 425 |
| adc | Corki vs Xayah | 52.3% | 45.9% | 861 |
| top | Jax vs Olaf | 55.0% | 48.6% | 573 |
| support | Karma vs Leona | 41.5% | 47.8% | 467 |
| top | Camille vs Jayce | 59.7% | 53.6% | 407 |
| support | Nautilus vs Seraphine | 53.3% | 47.7% | 512 |

## Best champions by role (16.23, regularly played picks only)

- **top:** Poppy 52.7% (1,925), Fiora 52.5% (8,408), Camille 52.2% (10,237), Darius 52.0% (8,294), Warwick 51.9% (2,159)
- **jungle:** Nidalee 52.8% (8,445), Udyr 52.6% (2,865), Zyra 52.4% (5,321), Shaco 52.4% (5,829), Ivern 52.4% (2,777)
- **mid:** Vel'Koz 53.3% (2,014), Annie 53.0% (4,298), Zoe 52.9% (5,392), Riven 52.2% (1,650), Ekko 51.9% (8,981)
- **adc:** Vel'Koz 56.2% (2,889), Karthus 53.5% (2,499), Hwei 53.2% (2,443), Yasuo 53.2% (3,430), Aurelion Sol 52.8% (1,806)
- **support:** Elise 52.9% (2,670), Alistar 52.4% (18,588), Rell 52.2% (10,917), Galio 52.1% (2,539), Zilean 51.7% (4,983)

To use this data in the game: `python3 tools/update_data.py --matchups <state>/rows-16.23.txt --source "Riot API, patch 26.23, Emerald+"`
Only do this once LaneLock has an approved production API key.
