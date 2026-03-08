import MetaTrader5 as mt5
from config import RISK_PER_TRADE, DAILY_MAX_LOSS, RR_RATIO, MAGIC_NUMBER
from datetime import datetime

def daily_loss_exceeded():
    today = datetime.utcnow().date()
    # Note: This requires history to be loaded in terminal
    history = mt5.history_deals_get(datetime(today.year, today.month, today.day), datetime.utcnow())

    if history is None:
        return False

    total_profit = sum(deal.profit for deal in history)
    account = mt5.account_info()
    if not account:
        return False
        
    balance = account.balance

    if total_profit < -(balance * DAILY_MAX_LOSS):
        return True

    return False

def calculate_lot(symbol, sl_price_distance):
    account = mt5.account_info()
    if not account:
        return 0.01
        
    balance = account.balance
    risk_amount = balance * RISK_PER_TRADE

    symbol_info = mt5.symbol_info(symbol)
    if not symbol_info:
        return 0.01
        
    tick_value = symbol_info.trade_tick_value
    tick_size = symbol_info.trade_tick_size

    if tick_size == 0:
        return 0.01

    value_per_point = tick_value / tick_size
    
    if value_per_point == 0 or sl_price_distance == 0:
        return 0.01
        
    lot = risk_amount / (sl_price_distance * value_per_point)

    return round(max(lot, 0.01), 2)

import time

def place_trade(symbol, signal, df, max_retries=3):
    tick = mt5.symbol_info_tick(symbol)
    if not tick:
        return
        
    price = tick.ask if signal == "BUY" else tick.bid

    atr_value = df['atr'].iloc[-1]
    sl_distance = atr_value
    tp_distance = atr_value * RR_RATIO

    sl = price - sl_distance if signal == "BUY" else price + sl_distance
    tp = price + tp_distance if signal == "BUY" else price - tp_distance

    lot = calculate_lot(symbol, sl_distance)

    request = {
        "action": mt5.TRADE_ACTION_DEAL,
        "symbol": symbol,
        "volume": lot,
        "type": mt5.ORDER_TYPE_BUY if signal == "BUY" else mt5.ORDER_TYPE_SELL,
        "price": price,
        "sl": sl,
        "tp": tp,
        "deviation": 20,
        "magic": MAGIC_NUMBER,
        "comment": "InstitutionalBot",
        "type_time": mt5.ORDER_TIME_GTC,
        "type_filling": mt5.ORDER_FILLING_IOC,
    }

    for i in range(max_retries):
        result = mt5.order_send(request)
        
        if result.retcode == mt5.TRADE_RETCODE_DONE:
            print(f"Order sent successfully: {result}")
            return result
        elif result.retcode in [mt5.TRADE_RETCODE_REQUOTE, mt5.TRADE_RETCODE_CONNECTION]:
            print(f"Transient error {result.retcode}, retrying ({i+1}/{max_retries})...")
            time.sleep(1)
            # Refresh price
            tick = mt5.symbol_info_tick(symbol)
            if not tick: break
            price = tick.ask if signal == "BUY" else tick.bid
            request['price'] = price
            continue
        else:
            print(f"Order failed with error: {result.retcode} ({result.comment})")
            return result
            
    print("Max retries reached for order.")
    return None
