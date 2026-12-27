import { async } from 'regenerator-runtime';
import { TIMEOUT_SEC } from './config.js';

const timeout = function (s) {
  return new Promise(function (_, reject) {
    setTimeout(function () {
      reject(new Error(`Request took too long! Timeout after ${s} second`));
    }, s * 1000);
  });
};

// Recipes come from other people, so their text must not run as HTML
export const escapeHTML = function (text) {
  const el = document.createElement('div');
  el.textContent = text;
  return el.innerHTML.replaceAll('"', '&quot;');
};

// Shows 0.333 as '1/3' and 1.5 as '1 1/2'
export const formatQuantity = function (quantity) {
  if (!quantity) return '';

  for (const bottom of [1, 2, 3, 4, 5, 6, 8]) {
    const top = Math.round(quantity * bottom);
    if (top === 0 || Math.abs(top / bottom - quantity) > 0.005) continue;

    const whole = Math.floor(top / bottom);
    const rest = top % bottom;
    return [whole || '', rest ? `${rest}/${bottom}` : ''].join(' ').trim();
  }

  return String(+quantity.toFixed(2));
};

// Reads '2', '0.5', '1/2' and '1 1/2'
export const parseQuantity = function (text) {
  return text
    .trim()
    .split(/\s+/)
    .reduce((sum, part) => {
      const [top, bottom = 1] = part.split('/');
      return sum + top / bottom;
    }, 0);
};

export const AJAX = async function (url, uploadData = undefined) {
  try {
    const fetchPro = uploadData
      ? fetch(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(uploadData),
        })
      : fetch(url);

    const res = await Promise.race([fetchPro, timeout(TIMEOUT_SEC)]);
    const data = await res.json();

    if (!res.ok) throw new Error(`${data.message} ${res.status}`);
    return data;
  } catch (err) {
    throw err;
  }
};

/*
export const getJSON = async function (url) {
  try {
    const fetchPro = fetch(url);
    const res = await Promise.race([fetchPro, timeout(TIMEOUT_SEC)]);
    const data = await res.json();

    if (!res.ok) throw new Error(`${data.message} ${res.status}`);
    return data;
  } catch (err) {
    throw err;
  }
};

export const sendJSON = async function (url, uploadData) {
  try {
    const fetchPro = fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(uploadData),
    });

    const res = await Promise.race([fetchPro, timeout(TIMEOUT_SEC)]);
    const data = await res.json();

    if (!res.ok) throw new Error(`${data.message} ${res.status}`);
    return data;
  } catch (err) {
    throw err;
  }
};
*/
