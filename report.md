# LaneLock data collector

Games counted so far, by game version: 16.21: 3,412, 16.22: 163,835, 16.23: 243,021, 16.24: 44,126.

## Version 16.24

- 44,126 games (euw1: 15,009, kr: 16,137, na1: 12,980)
- 17,084 lane matchups seen: 1,056 with 50+ games, 84 with 200+, 1 with 1,000+

## Version 16.23

- 243,021 games (euw1: 84,910, kr: 88,022, na1: 70,089)
- 27,303 lane matchups seen: 4,563 with 50+ games, 1,508 with 200+, 105 with 1,000+

## Version 16.22

- 163,835 games (euw1: 57,245, kr: 57,970, na1: 48,620)
- 24,378 lane matchups seen: 3,513 with 50+ games, 916 with 200+, 54 with 1,000+

## Compared with the game's current numbers (LoLalytics, patch 26.22, Emerald+)

Matchups with 100+ of our games that the game also has: 318.

- Correlation: 0.32 (1.00 would be identical)
- Average difference: 3.37 win-rate points
- Same favourite in 65% of matchups that aren't close to even

Biggest disagreements among matchups with 400+ of our games (smaller samples are mostly noise):

| Lane | Matchup | Ours | Current | Our games |
|---|---|---|---|---|
| adc | Corki vs Ezreal | 50.3% | 52.5% | 593 |
| support | Lulu vs Nautilus | 48.9% | 51.0% | 425 |
| adc | Caitlyn vs Jhin | 45.1% | 47.1% | 426 |
| adc | Corki vs Jhin | 52.9% | 51.0% | 770 |
| support | Alistar vs Nautilus | 52.5% | 54.0% | 463 |
| adc | Jhin vs Yunara | 49.6% | 50.7% | 579 |
| adc | Ezreal vs Jhin | 46.6% | 45.8% | 1,142 |
| adc | Jhin vs Zeri | 48.1% | 47.3% | 514 |
| adc | Ezreal vs Kai'Sa | 44.7% | 45.4% | 760 |
| support | Lulu vs Nami | 48.4% | 48.9% | 409 |

## Best champions by role (16.24, regularly played picks only)

- **top:** Anivia 56.6% (553), Quinn 53.3% (525), Fiora 52.9% (2,624), Shen 52.6% (1,365), Darius 52.2% (2,086)
- **jungle:** Nunu & Willump 54.3% (1,149), Bel'Veth 54.0% (1,214), Zyra 53.8% (1,564), Udyr 53.7% (758), Nidalee 53.4% (2,424)
- **mid:** Riven 53.1% (603), Qiyana 52.8% (944), Hwei 52.7% (1,584), Vel'Koz 52.7% (537), Cassiopeia 52.7% (923)
- **adc:** Karthus 56.7% (637), Hwei 55.2% (824), Aurelion Sol 53.3% (735), Yasuo 52.9% (1,004), Taliyah 52.8% (702)
- **support:** Maokai 55.8% (824), Poppy 53.7% (1,188), Rell 52.8% (3,144), Taric 52.8% (693), Senna 52.6% (2,715)

To use this data in the game: `python3 tools/update_data.py --matchups <state>/rows-16.24.txt --source "Riot API, patch 26.24, Emerald+"`
Only do this once LaneLock has an approved production API key.
