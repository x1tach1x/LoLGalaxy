# LaneLock data collector

Games counted so far, by game version: 16.21: 3,412, 16.22: 163,835, 16.23: 226,011, 16.24: 23,258.

## Version 16.24

- 23,258 games (euw1: 7,784, kr: 8,427, na1: 7,047)
- 13,674 lane matchups seen: 374 with 50+ games, 16 with 200+, 0 with 1,000+

## Version 16.23

- 226,011 games (euw1: 79,572, kr: 82,800, na1: 63,639)
- 26,749 lane matchups seen: 4,349 with 50+ games, 1,387 with 200+, 89 with 1,000+

## Version 16.22

- 163,835 games (euw1: 57,245, kr: 57,970, na1: 48,620)
- 24,378 lane matchups seen: 3,513 with 50+ games, 916 with 200+, 54 with 1,000+

## Compared with the game's current numbers (LoLalytics, patch 26.22, Emerald+)

Matchups with 100+ of our games that the game also has: 1,816.

- Correlation: 0.44 (1.00 would be identical)
- Average difference: 3.05 win-rate points
- Same favourite in 70% of matchups that aren't close to even

Biggest disagreements among matchups with 400+ of our games (smaller samples are mostly noise):

| Lane | Matchup | Ours | Current | Our games |
|---|---|---|---|---|
| mid | Orianna vs Yasuo | 56.0% | 47.5% | 407 |
| top | Aatrox vs Gangplank | 42.2% | 50.8% | 405 |
| support | Milio vs Thresh | 41.3% | 49.5% | 436 |
| adc | Yunara vs Zeri | 50.0% | 42.3% | 1,346 |
| adc | Sivir vs Yunara | 45.5% | 52.8% | 516 |
| top | K'Sante vs Renekton | 53.2% | 46.4% | 408 |
| adc | Corki vs Jinx | 54.6% | 47.8% | 603 |
| jungle | Hecarim vs Qiyana | 51.3% | 57.9% | 618 |
| jungle | Cho'Gath vs Lee Sin | 47.8% | 54.2% | 494 |
| mid | Galio vs Yone | 53.8% | 47.5% | 595 |

## Best champions by role (16.23, regularly played picks only)

- **top:** Poppy 53.2% (2,723), Fiora 52.4% (12,023), Tryndamere 52.4% (5,969), Warwick 52.1% (3,082), Darius 52.0% (11,605)
- **jungle:** Zyra 53.0% (7,549), Ivern 52.9% (3,986), Nidalee 52.9% (11,658), Udyr 52.3% (4,131), Rek'Sai 52.3% (6,381)
- **mid:** Annie 52.9% (6,046), Zoe 52.6% (7,641), Riven 52.6% (2,468), Vel'Koz 52.4% (2,830), Qiyana 52.3% (4,899)
- **adc:** Vel'Koz 55.4% (4,119), Karthus 53.6% (3,456), Aurelion Sol 53.6% (2,730), Hwei 52.8% (3,568), Yasuo 52.8% (4,846)
- **support:** Alistar 52.3% (26,434), Rell 52.3% (15,443), Elise 52.0% (3,829), Maokai 52.0% (4,307), Taric 51.9% (3,501)

To use this data in the game: `python3 tools/update_data.py --matchups <state>/rows-16.23.txt --source "Riot API, patch 26.23, Emerald+"`
Only do this once LaneLock has an approved production API key.
