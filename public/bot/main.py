import time
import MetaTrader5 as mt5
from mt5_connector import connect, get_forex_symbols, check_connection
from strategy import generate_signal
from risk import place_trade, daily_loss_exceeded
from session import london_session
from news_filter import high_impact_news

# REPLACE THESE WITH YOUR CREDENTIALS
LOGIN = 12345678
PASSWORD = "YOUR_PASSWORD"
SERVER = "YOUR_BROKER_SERVER"

def main():
    # Initial connection loop
    while True:
        try:
            connect(LOGIN, PASSWORD, SERVER)
            break
        except Exception as e:
            print(f"Initial connection failed: {e}. Retrying in 60s...")
            time.sleep(60)

    print("Bot started. Monitoring market 24/7...")

    while True:
        try:
            # 24/7 Connection Check
            if not check_connection():
                print("Connection lost. Attempting to reconnect...")
                if not mt5.initialize(login=LOGIN, password=PASSWORD, server=SERVER):
                     print("Reconnection failed.")
                     time.sleep(60)
                     continue
                print("Reconnected successfully.")

            if not london_session():
                print("Outside London session. Sleeping...")
                time.sleep(60)
                continue

            if high_impact_news():
                print("High impact news detected. Sleeping...")
                time.sleep(60)
                continue

            if daily_loss_exceeded():
                print("Daily max loss reached. Stopping for today.")
                # Don't break, just sleep until next day
                time.sleep(3600) 
                continue

            symbols = get_forex_symbols()
            
            if not symbols:
                print("No symbols found or Market Watch empty.")
                time.sleep(10)
                continue

            for symbol in symbols:
                # Check if we already have a position
                positions = mt5.positions_get(symbol=symbol)
                if positions:
                    continue

                signal, df = generate_signal(symbol)

                if signal:
                    print(f"Signal found for {symbol}: {signal}")
                    place_trade(symbol, signal, df)

            time.sleep(60)
            
        except KeyboardInterrupt:
            print("Bot stopped by user.")
            break
        except Exception as e:
            print(f"Critical error in main loop: {e}")
            print("Restarting loop in 10 seconds...")
            time.sleep(10)

if __name__ == "__main__":
    main()
