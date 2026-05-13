const { Wallets } = require('fabric-network');
const path = require('path');
const fs = require('fs');

async function enrollUser() {
    try {
        const walletPath = path.join('/home/it_cen_ternomi/fabric-samples/murabaha-api', 'wallet');
        const wallet = await Wallets.newFileSystemWallet(walletPath);

        const credPath = path.resolve(
            '/home/it_cen_ternomi/fabric-samples/test-network',
            'organizations/peerOrganizations/org1.example.com/users/User1@org1.example.com/msp'
        );

        const certificate = fs.readFileSync(
            path.join(credPath, 'signcerts/User1@org1.example.com-cert.pem')
        ).toString();

        const privateKey = fs.readFileSync(
            path.join(credPath, 'keystore', fs.readdirSync(path.join(credPath, 'keystore'))[0])
        ).toString();

        const identity = {
            credentials: { certificate, privateKey },
            mspId: 'Org1MSP',
            type: 'X.509'
        };

        await wallet.put('appUser', identity);
        console.log('Successfully enrolled appUser into wallet!');

    } catch (error) {
        console.error('Failed to enroll user:', error);
    }
}

enrollUser();