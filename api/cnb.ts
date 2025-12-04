// api/cnb.ts
import type { VercelRequest, VercelResponse } from '@vercel/node';

const CNB_URL =
  'https://www.cnb.cz/en/financial-markets/foreign-exchange-market/central-bank-exchange-rate-fixing/central-bank-exchange-rate-fixing/daily.txt';

export default async function handler(_: VercelRequest, res: VercelResponse) {
  try {
    const response = await fetch(CNB_URL);

    if (!response.ok) {
      res.status(response.status).send('Error fetching CNB data');
      return;
    }

    const text = await response.text();

    // allow your frontend to read it
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');

    res.status(200).send(text);
  } catch (error) {
    res.status(500).send('Internal server error');
  }
}
