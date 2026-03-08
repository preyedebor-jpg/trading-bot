import pandas as pd
from datetime import datetime, timedelta

def high_impact_news():
    try:
        news = pd.read_csv("news.csv")
        now = datetime.utcnow()
        for _, row in news.iterrows():
            event_time = pd.to_datetime(row['time'])
            if abs((event_time - now).total_seconds()) < 7200:
                return True
    except:
        return False
    return False
