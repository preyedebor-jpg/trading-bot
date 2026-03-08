from datetime import datetime
from config import LONDON_START, LONDON_END

def london_session():
    hour = datetime.utcnow().hour
    return LONDON_START <= hour <= LONDON_END
