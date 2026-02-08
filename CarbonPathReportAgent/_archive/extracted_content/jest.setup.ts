/**
 * Jest Setup File
 * 
 * 全域測試設定和模擬
 */

// 模擬 console 方法以減少測試輸出
global.console = {
    ...console,
    log: jest.fn(),
    debug: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
};

// 設定測試超時
jest.setTimeout(10000);

// 模擬環境變數
process.env.NODE_ENV = 'test';
