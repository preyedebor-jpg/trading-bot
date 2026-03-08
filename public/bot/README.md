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
- **Strategy**: Volume-Based Support & Resistance with Price Action
  - Uses high-volume candles (>1.5x avg) to identify key levels
  - **Confirmation**: Requires a Pin Bar (Hammer/Shooting Star) rejection at these levels
- 3% risk per trade
- 5% daily kill switch
- One trade per pair
- Auto SL (ATR based)
- Auto TP (1:2 RR)
- News filter support

## Quick Start

1.  **Download**: Get all files from this repository.
2.  **Install**: Run `pip install -r requirements.txt`.
3.  **Configure**: Update `main.py` with your MT5 login details.
4.  **Run**: Execute `run_bot.bat` (Windows) or `python main.py`.

See `setup_instructions.md` for detailed steps.

## Requirements
- Python 3.8+
- MetaTrader 5 Terminal (Installed and Logged In)
- Dependencies: `pip install -r requirements.txt`
