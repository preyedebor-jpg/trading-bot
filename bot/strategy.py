import MetaTrader5 as mt5
import pandas as pd
from indicators import ema, atr
from config import TIMEFRAME

def get_data(symbol):
    rates = mt5.copy_rates_from_pos(symbol, TIMEFRAME, 0, 500)
    if rates is None:
        return pd.DataFrame()
    df = pd.DataFrame(rates)
    return df

def generate_signal(symbol):
    df = get_data(symbol)
    if df.empty:
        return None, None

    df['ema200'] = ema(df['close'], 200)
    df['atr'] = atr(df)

    if df['close'].iloc[-1] > df['ema200'].iloc[-1]:
        return "BUY", df
    elif df['close'].iloc[-1] < df['ema200'].iloc[-1]:
        return "SELL", df

    return None, df
