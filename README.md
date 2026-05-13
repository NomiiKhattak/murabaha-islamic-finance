# Murabaha Islamic Finance Platform

A full-stack Shariah-compliant Islamic finance application built on Hyperledger Fabric blockchain. Implements Murabaha — the most widely used Islamic finance instrument in KSA.

## What is Murabaha?
Murabaha is a cost-plus sale contract where the bank purchases an asset and sells it to the customer at cost + profit margin. No interest (riba) involved — fully Shariah-compliant! ✅

## Tech Stack
- **Blockchain:** Hyperledger Fabric v2.5
- **Smart Contract:** Go (Chaincode)
- **Backend API:** Node.js + Express
- **Frontend:** HTML + CSS + JavaScript

## Features
- Create Murabaha contracts on blockchain
- Live price calculator (cost + profit preview)
- Make installment payments
- Track payment progress with visual bar
- Get contract details
- Search contracts by customer
- Separate beautiful results page

## API Endpoints
| Method | Endpoint | Description |
|---|---|---|
| POST | /murabaha/create | Create new Murabaha contract |
| POST | /murabaha/payment | Make installment payment |
| GET | /murabaha/contract/:id | Get contract details |
| GET | /murabaha/customer/:customer | Get contracts by customer |

## Murabaha Calculation
## KSA Relevance
- Al Rajhi Bank processes millions of Murabaha contracts yearly
- SAMA pushing for digital transformation of Islamic finance
- Vision 2030 goal: digitize all financial services
- This platform mirrors real KSA banking operations

## Developer
**Nouman Khalid** — AI Systems & Automation Specialist
Blockchain & Digital Platforms | Riyadh, Saudi Arabia