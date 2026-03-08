import pandas as pd
import numpy as np

def ema(series, period):
    return series.ewm(span=period, adjust=False).mean()

def atr(df, period=14):
    high_low = df['high'] - df['low']
    high_close = abs(df['high'] - df['close'].shift())
    low_close = abs(df['low'] - df['close'].shift())
    ranges = pd.concat([high_low, high_close, low_close], axis=1)
    true_range = ranges.max(axis=1)
    return true_range.rolling(period).mean()

def volume_based_sr(df, period=20, multiplier=1.5):
    """
    Identifies Support and Resistance levels based on high volume candles.
    A candle with volume > 1.5x average is considered significant.
    Its High becomes Resistance, Low becomes Support.
    These levels are carried forward until a new significant candle forms.
    """
    df['vol_ma'] = df['tick_volume'].rolling(window=period).mean()
    
    # Identify volume spikes
    # We use .shift(1) to ensure we are using COMPLETED candles to set levels for the current candle
    # This avoids look-ahead bias and repainting
    prev_vol = df['tick_volume'].shift(1)
    prev_ma = df['vol_ma'].shift(1)
    prev_high = df['high'].shift(1)
    prev_low = df['low'].shift(1)
    
    is_spike = prev_vol > (prev_ma * multiplier)
    
    # Initialize series with NaN
    resistance = pd.Series(np.nan, index=df.index)
    support = pd.Series(np.nan, index=df.index)
    
    # Set levels where spike occurred
    resistance[is_spike] = prev_high[is_spike]
    support[is_spike] = prev_low[is_spike]
    
    # Forward fill to propagate the most recent significant levels
    resistance = resistance.ffill()
    support = support.ffill()
    
    return support, resistance

def is_bullish_pinbar(row):
    """
    Checks if a candle is a bullish pin bar (Hammer).
    Logic: Lower wick >= 2 * Body
    """
    body = abs(row['close'] - row['open'])
    lower_wick = min(row['close'], row['open']) - row['low']
    return lower_wick >= (2 * body)

def is_bearish_pinbar(row):
    """
    Checks if a candle is a bearish pin bar (Shooting Star).
    Logic: Upper wick >= 2 * Body
    """
    body = abs(row['close'] - row['open'])
    upper_wick = row['high'] - max(row['close'], row['open'])
    return upper_wick >= (2 * body)

def volume_ma(df, period=20):
    """
    Calculates the Moving Average of Volume.
    """
    return df['tick_volume'].rolling(window=period).mean()
