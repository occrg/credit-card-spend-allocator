# Credit Card Spend Allocator
## Description
A tool that helps couples share credit cards and allocate the spend between them so they can maximise credit card rewards.

## Current functionality
Simply insert an American Express transaction csv into a database.

## Future functionality
1. CSV upload from web app.
1. Allocate who is responsible for each transaction.
1. Match transaction to payment from joint card.
1. Handle upload of Starling transactions.
1. Online hosting and security for me.
1. Automatically detect whether transaction has been settled.
1. Automatically allocate who is responsible for transaction based on rules.
1. Enable payment to joint card for what you owe.
1. Calculate your balance across cards.
1. Connect to Starling API to auto import Starling data.
1. Support multiple different payment cards.
1. Track progress towards spend goals.
1. Visualise spend split for different categories.
1. Enable others to sign up and use.

## Prerequisites
1. You must have postgresql installed.

## Instructions
1. Run postgres server.
1. Create database with the command `createdb credit_card_spend_allocator`.
1. Run postgresql server.
1. Setup users.
1. Run the SQL commands in the `migrations` folder.
1. Create a file called `.env` and enter your environmental variables in there.
1. Download a transaction csv from American Express website.
1. Run backend server by going to `backend` and then running `npm run start-backend`.
1. Run frontend server by going to `frontend` and then running `npm run dev`.
1. Go to the URL where the node server is running.
1. Upload the transaction file.
1. Verify via the logs that the transactions in the file have uploaded to the database.


## To Do
This is a list of things to do for the project, not including implementing the "future functionality" above.
1. Write tests for existing functions and develop using TDD.
1. Linting, prettifying, etc.
1. Style for file upload button.
1. Loading and error states for file upload.
1. Ensure transactions that already exist in database are skipped.
1. Handle Amex transaction record without an address.
1. Consider whether primary key of spend_transactions should be primary key.

## Challenges
None yet.