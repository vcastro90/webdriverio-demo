export const config = {
    runner: 'local',
    specs: [
        './test/specs/**/*.js'
    ],
    exclude: [],
    maxInstances: 1,
    capabilities: [{
        maxInstances: 1,
        browserName: 'chrome',
        'goog:chromeOptions': {
            args: (() => {
                const baseArgs = [
                    '--disable-gpu',
                    '--no-sandbox',
                    '--disable-dev-shm-usage'
                ];
                
                const headedValue = process.env.HEADED;
                const isHeaded = headedValue === 'true' || headedValue === '1';
                
                console.log(`\n🔍 MODO: ${isHeaded ? '✅ HEADED' : '⚫ HEADLESS'}`);
                
                if (!isHeaded) {
                    baseArgs.push('--headless=new');
                } else {
                    baseArgs.push('--start-maximized');
                }
                
                return baseArgs;
            })()
        }
    }],
    logLevel: 'info',
    bail: 0,
    baseUrl: 'https://the-internet.herokuapp.com',
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,
    services: [],
    framework: 'mocha',
    reporters: ['spec'],
    mochaOpts: {
        ui: 'bdd',
        timeout: 60000
    },
    
    before: async () => {
        await browser.setTimeout({
            'pageLoad': 20000,
            'script': 30000,
            'implicit': 10000
        });
    },
    
    beforeTest: async (test) => {
        console.log(`Starting test: ${test.title}`);
    },
    
    afterTest: async (test, context, { error }) => {
        if (error) {
            await browser.saveScreenshot(`./error-${Date.now()}.png`);
        }
    }
};