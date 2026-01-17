import fastf1
from fastf1 import Cache

Cache.enable_cache("cache")

def load_season(year, driver_a, driver_b=None):
    rounds = []
    momentum = []
    sector_deltas = []
    tyre_stints = []
    comparison = []

    schedule = fastf1.get_event_schedule(year)

    for rnd in schedule["RoundNumber"]:
        try:
            session = fastf1.get_session(year, rnd, "R")
            session.load()

            laps = session.laps
            driver_laps = laps.pick_driver(driver_a)

            if driver_laps.empty:
                continue

            avg_s1 = driver_laps["Sector1Time"].mean().total_seconds()
            avg_s2 = driver_laps["Sector2Time"].mean().total_seconds()
            avg_s3 = driver_laps["Sector3Time"].mean().total_seconds()

            sectors = [avg_s1, avg_s2, avg_s3]

            result = session.results
            pos = int(result[result["Abbreviation"] == driver_a]["Position"].values[0])
            score = max(0, 100 - pos * 7)

            stint = driver_laps[["LapNumber", "Compound"]].dropna().to_dict("records")

            rounds.append(f"R{rnd}")
            momentum.append(score)
            sector_deltas.append(sectors)
            tyre_stints.append(stint)

            if driver_b:
                pos_b = int(
                    result[result["Abbreviation"] == driver_b]["Position"].values[0]
                )
                comparison.append([score, max(0, 100 - pos_b * 7)])

        except Exception:
            continue

    return {
        "rounds": rounds,
        "momentum": momentum,
        "sectors": sector_deltas,
        "stints": tyre_stints,
        "comparison": comparison,
    }