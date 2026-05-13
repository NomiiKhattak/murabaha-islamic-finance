const express = require('express');
const { Gateway, Wallets } = require('fabric-network');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(express.json());
const PORT = 3002;

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/results.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'results.html'));
});

app.use(express.static(__dirname));

async function connectToNetwork() {
    const ccpPath = path.resolve(
        '/home/it_cen_ternomi/fabric-samples/test-network',
        'organizations/peerOrganizations/org1.example.com',
        'connection-org1.json'
    );
    const ccp = JSON.parse(fs.readFileSync(ccpPath, 'utf8'));
    const walletPath = path.join('/home/it_cen_ternomi/fabric-samples/murabaha-api', 'wallet');
    const wallet = await Wallets.newFileSystemWallet(walletPath);
    const identity = await wallet.get('appUser');
    if (!identity) {
        throw new Error('appUser identity not found. Run enrollUser first.');
    }
    const gateway = new Gateway();
    await gateway.connect(ccp, {
        wallet,
        identity: 'appUser',
        discovery: { enabled: true, asLocalhost: true }
    });
    const network = await gateway.getNetwork('mychannel');
    const contract = network.getContract('murabaha');
    return { gateway, contract };
}

app.post('/murabaha/create', async (req, res) => {
    try {
        const { id, customer, bank, assetType, costPrice, profitMargin, installments } = req.body;
        const { gateway, contract } = await connectToNetwork();
        await contract.submitTransaction('CreateMurabaha', id, customer, bank, assetType, costPrice.toString(), profitMargin.toString(), installments.toString());
        await gateway.disconnect();
        res.json({ success: true, message: `Murabaha contract ${id} created successfully!` });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.post('/murabaha/payment', async (req, res) => {
    try {
        const { id, amount } = req.body;
        const { gateway, contract } = await connectToNetwork();
        await contract.submitTransaction('MakePayment', id, amount.toString());
        await gateway.disconnect();
        res.json({ success: true, message: `Payment of ${amount} SAR made for contract ${id}` });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.get('/murabaha/contract/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { gateway, contract } = await connectToNetwork();
        const result = await contract.evaluateTransaction('GetContract', id);
        await gateway.disconnect();
        res.json(JSON.parse(result.toString()));
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.get('/murabaha/customer/:customer', async (req, res) => {
    try {
        const { customer } = req.params;
        const { gateway, contract } = await connectToNetwork();
        const result = await contract.evaluateTransaction('GetContractsByCustomer', customer);
        await gateway.disconnect();
        res.json(JSON.parse(result.toString()));
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
});

app.listen(PORT, () => {
    console.log(`Murabaha API running on port ${PORT}`);
});