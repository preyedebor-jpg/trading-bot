# Setup Instructions

## Prerequisites

1.  **Python 3.8+**: Ensure you have Python installed. You can download it from [python.org](https://www.python.org/).
2.  **MetaTrader 5 Terminal**: Install the MT5 terminal from your broker and log in to your account.
3.  **Enable Algo Trading**: In MT5, go to `Tools` -> `Options` -> `Expert Advisors` and check "Allow algorithmic trading".

## Installation

1.  **Download Code**: Download all the files in this folder to your local machine.
2.  **Install Dependencies**: Open a terminal/command prompt in the folder and run:
    ```bash
    pip install -r requirements.txt
    ```

## Configuration

1.  **Edit `main.py`**: Open `main.py` and update the following variables with your MT5 credentials:
    ```python
    LOGIN = 12345678
    PASSWORD = "YOUR_PASSWORD"
    SERVER = "YOUR_BROKER_SERVER"
    ```
2.  **Edit `config.py`**: Adjust risk settings if needed (e.g., `RISK_PER_TRADE`, `DAILY_MAX_LOSS`).

## Running the Bot

### Windows
Double-click the `run_bot.bat` file.

### Linux/Mac
Open a terminal in the folder and run:
```bash
python main.py
```

## Troubleshooting

-   **"MT5 initialize failed"**: Ensure your MT5 terminal is running and you are logged in. Check your login credentials in `main.py`.
-   **"No symbols found"**: Ensure the Market Watch window in MT5 has the symbols you want to trade (e.g., EURUSD, GBPUSD).
