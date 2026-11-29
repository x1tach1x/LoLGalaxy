# LaneLock data collector

Games counted so far, by game version: 16.21: 3,412, 16.22: 163,813, 16.23: 169,113.

## Version 16.23

- 169,113 games (euw1: 59,282, kr: 63,304, na1: 46,527)
- 24,626 lane matchups seen: 3,607 with 50+ games, 965 with 200+, 51 with 1,000+

## Version 16.22

- 163,813 games (euw1: 57,239, kr: 57,964, na1: 48,610)
- 24,378 lane matchups seen: 3,512 with 50+ games, 915 with 200+, 54 with 1,000+

## Version 16.21

- 3,412 games (euw1: 963, kr: 470, na1: 1,979)
- 5,971 lane matchups seen: 2 with 50+ games, 0 with 200+, 0 with 1,000+

## Compared with the game's current numbers (LoLalytics, patch 26.22, Emerald+)

Matchups with 100+ of our games that the game also has: 1,555.

- Correlation: 0.41 (1.00 would be identical)
- Average difference: 3.16 win-rate points
- Same favourite in 69% of matchups that aren't close to even

Biggest disagreements among matchups with 400+ of our games (smaller samples are mostly noise):

| Lane | Matchup | Ours | Current | Our games |
|---|---|---|---|---|
| adc | Draven vs Yunara | 59.0% | 48.8% | 417 |
| adc | Yunara vs Zeri | 50.8% | 42.3% | 994 |
| adc | Corki vs Jinx | 56.2% | 47.8% | 463 |
| jungle | Hecarim vs Qiyana | 50.5% | 57.9% | 483 |
| mid | Ahri vs Syndra | 57.8% | 51.2% | 818 |
| mid | Galio vs Yone | 54.0% | 47.5% | 443 |
| top | Jax vs Olaf | 54.8% | 48.6% | 600 |
| adc | Corki vs Xayah | 51.8% | 45.9% | 899 |
| mid | Galio vs Sylas | 48.6% | 54.4% | 414 |
| support | Karma vs Leona | 42.1% | 47.8% | 487 |

## Best champions by role (16.23, regularly played picks only)

- **top:** Poppy 53.1% (2,023), Fiora 52.3% (8,853), Warwick 52.2% (2,266), Camille 52.1% (10,739), Darius 51.9% (8,717)
- **jungle:** Nidalee 52.9% (8,827), Zyra 52.6% (5,576), Ivern 52.3% (2,892), Udyr 52.3% (3,026), Shaco 52.3% (6,155)
- **mid:** Vel'Koz 53.0% (2,091), Annie 52.9% (4,526), Zoe 52.7% (5,674), Riven 52.1% (1,753), Ekko 52.1% (9,473)
- **adc:** Vel'Koz 55.8% (3,047), Karthus 53.4% (2,621), Hwei 53.2% (2,569), Yasuo 53.1% (3,590), Aurelion Sol 52.8% (1,917)
- **support:** Elise 52.8% (2,808), Rell 52.2% (11,381), Alistar 52.2% (19,472), Galio 52.0% (2,694), Maokai 51.8% (3,249)

To use this data in the game: `python3 tools/update_data.py --matchups <state>/rows-16.23.txt --source "Riot API, patch 26.23, Emerald+"`
Only do this once LaneLock has an approved production API key.
