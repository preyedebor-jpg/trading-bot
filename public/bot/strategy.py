import MetaTrader5 as mt5
import pandas as pd
from indicators import atr, volume_based_sr, is_bullish_pinbar, is_bearish_pinbar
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

    # Calculate Indicators
    df['atr'] = atr(df)
    df['support'], df['resistance'] = volume_based_sr(df, period=20, multiplier=1.5)
    
    # Get latest candle
    current = df.iloc[-1]
    
    # Check for valid data
    if pd.isna(current['support']) or pd.isna(current['resistance']):
        return None, df

    # Strategy Logic: Volume-Based S/R Bounce with Price Action (Pin Bar)
    # We use the levels defined by the most recent significant volume spike.
    
    # BUY: Price tests Support AND forms a Bullish Pin Bar (Hammer)
    if current['low'] <= current['support'] and is_bullish_pinbar(current):
        return "BUY", df
        
    # SELL: Price tests Resistance AND forms a Bearish Pin Bar (Shooting Star)
    elif current['high'] >= current['resistance'] and is_bearish_pinbar(current):
        return "SELL", df

    return None, df
