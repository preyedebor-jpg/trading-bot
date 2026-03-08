# Institutional MT5 Bot

## Setup Instructions

1. **Install Python 3.8+**
2. **Install MetaTrader 5 Terminal** (Windows required)
3. **Install Dependencies**:
   ```bash
   pip install MetaTrader5 pandas numpy
   ```
4. **Configure Credentials**:
   Open `main.py` and update:
   ```python
   LOGIN = 12345678
   PASSWORD = "YOUR_PASSWORD"
   SERVER = "YOUR_BROKER_SERVER"
   ```
5. **Run the Bot**:
   ```bash
   python main.py
   ```

## Features
- Trades ALL USD pairs
- London session only (07:00 - 16:00 UTC)
- 3% risk per trade
- 5% daily kill switch
- One trade per pair
- Auto SL (ATR based)
- Auto TP (1:2 RR)
- News filter support
