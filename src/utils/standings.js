import { ZONES } from '../data/initialData';

/**
 * Computes points for a single series (1 point per category won, out of 9).
 */
export function getSeriesScore(series) {
  const matches = series?.matches || [];
  let scoreA = 0;
  let scoreB = 0;

  for (const m of matches) {
    if (m.winner === 'A') scoreA += 1;
    if (m.winner === 'B') scoreB += 1;
  }

  const isDefined = scoreA >= 5 || scoreB >= 5;
  return { scoreA, scoreB, isDefined };
}

/**
 * Computes automatic zone standings from all group-stage series.
 * Scoring:
 * - Series win (score >= 5 or higher score with finished series): 2 pts
 * - Played (PJ): series has at least 1 decided category
 * - Tiebreakers: Pts Serie > Dif Categorías > Categorías a Favor
 */
export function computeZoneStandings(teams, seriesList) {
  const standingsByZone = {};

  for (const zone of ZONES) {
    const zoneTeams = teams.filter((t) => t.zone === zone);
    const map = {};

    for (const team of zoneTeams) {
      map[team.id] = {
        team,
        pj: 0,
        pg: 0,
        pp: 0,
        pts: 0,
        cf: 0,
        cc: 0,
        dif: 0,
      };
    }

    const zoneSeries = seriesList.filter((s) => !s.isPlayoff && s.zone === zone);
    for (const s of zoneSeries) {
      const rowA = map[s.teamAId];
      const rowB = map[s.teamBId];
      if (!rowA || !rowB) continue;

      const { scoreA, scoreB } = getSeriesScore(s);
      const playedMatches = scoreA + scoreB;
      if (playedMatches === 0) continue;

      rowA.cf += scoreA;
      rowA.cc += scoreB;
      rowB.cf += scoreB;
      rowB.cc += scoreA;

      const seriesFinished = scoreA >= 5 || scoreB >= 5 || playedMatches === 9;
      if (seriesFinished) {
        rowA.pj += 1;
        rowB.pj += 1;
        if (scoreA > scoreB) {
          rowA.pg += 1;
          rowA.pts += 2;
          rowB.pp += 1;
        } else if (scoreB > scoreA) {
          rowB.pg += 1;
          rowB.pts += 2;
          rowA.pp += 1;
        }
      }
    }

    const rows = Object.values(map).map((r) => ({
      ...r,
      dif: r.cf - r.cc,
    }));

    rows.sort((a, b) => {
      if (b.pts !== a.pts) return b.pts - a.pts;
      if (b.dif !== a.dif) return b.dif - a.dif;
      if (b.cf !== a.cf) return b.cf - a.cf;
      return a.team.name.localeCompare(b.team.name);
    });

    standingsByZone[zone] = rows.map((row, index) => ({
      ...row,
      qualifies: index < 2,
    }));
  }

  return standingsByZone;
}
