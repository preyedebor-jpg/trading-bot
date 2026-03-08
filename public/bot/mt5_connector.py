import MetaTrader5 as mt5

def connect(login, password, server):
    if not mt5.initialize(login=login, password=password, server=server):
        error_code = mt5.last_error()
        raise Exception(f"MT5 initialize failed, error code: {error_code}")
    
    if not mt5.terminal_info():
        error_code = mt5.last_error()
        mt5.shutdown()
        raise Exception(f"MT5 terminal info failed, error code: {error_code}")
        
    print(f"Connected to MT5: {mt5.terminal_info().name}")

def check_connection():
    if not mt5.terminal_info():
        return False
    return True

def get_forex_symbols():
    symbols = mt5.symbols_get()
    forex = []
    if symbols:
        for s in symbols:
            if s.path.startswith("Forex") and s.visible:
                forex.append(s.name)
    return forex
