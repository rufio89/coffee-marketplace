#!/usr/bin/env node
// Scrape og:image from each product's buyUrl
import { readFileSync } from 'fs';

const productsFile = readFileSync('src/data/products.ts', 'utf-8');

// Extract id + buyUrl pairs
const entries = [];
const idRegex = /id:\s*'([^']+)'/g;
const urlRegex = /buyUrl:\s*'([^']+)'/g;

let idMatch, urlMatch;
const ids = [];
const urls = [];
while ((idMatch = idRegex.exec(productsFile))) ids.push(idMatch[1]);
while ((urlMatch = urlRegex.exec(productsFile))) urls.push(urlMatch[1]);

for (let i = 0; i < ids.length; i++) {
  entries.push({ id: ids[i], buyUrl: urls[i] });
}

async function fetchOgImage(url, retries = 2) {
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
      },
      redirect: 'follow',
    });
    clearTimeout(timeout);
    const html = await res.text();

    // Try og:image first
    let match = html.match(/<meta[^>]*property=["']og:image["'][^>]*content=["']([^"']+)["']/i);
    if (!match) {
      match = html.match(/<meta[^>]*content=["']([^"']+)["'][^>]*property=["']og:image["']/i);
    }
    // Fallback: try twitter:image
    if (!match) {
      match = html.match(/<meta[^>]*name=["']twitter:image["'][^>]*content=["']([^"']+)["']/i);
    }
    if (!match) {
      match = html.match(/<meta[^>]*content=["']([^"']+)["'][^>]*name=["']twitter:image["']/i);
    }
    // Fallback: try first product image from Shopify CDN
    if (!match) {
      match = html.match(/https:\/\/cdn\.shopify\.com\/[^"'\s]+(?:\.jpg|\.png|\.webp)/i);
      if (match) match = [null, match[0]];
    }
    // Fallback: try Squarespace image
    if (!match) {
      match = html.match(/https:\/\/images\.squarespace-cdn\.com\/[^"'\s]+/i);
      if (match) match = [null, match[0]];
    }

    return match ? match[1] : null;
  } catch (err) {
    if (retries > 0) {
      await new Promise(r => setTimeout(r, 2000));
      return fetchOgImage(url, retries - 1);
    }
    return null;
  }
}

// Process in batches of 5
const results = {};
const batchSize = 5;
for (let i = 0; i < entries.length; i += batchSize) {
  const batch = entries.slice(i, i + batchSize);
  const promises = batch.map(async (entry) => {
    const img = await fetchOgImage(entry.buyUrl);
    results[entry.id] = img;
    const status = img ? '✓' : '✗';
    console.error(`${status} ${entry.id}: ${img || 'NOT FOUND'}`);
  });
  await Promise.all(promises);
}

// Output JSON
console.log(JSON.stringify(results, null, 2));
