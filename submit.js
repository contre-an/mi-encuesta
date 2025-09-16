// netlify/functions/submit.js
export async function handler(event) {
  const headers = {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 204, headers, body: '' };
  }

  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, headers, body: JSON.stringify({ error: 'Method Not Allowed' }) };
  }

  try {
    const params = new URLSearchParams(event.body || '');
    const nombre = params.get('nombre')?.trim();
    const opinion = params.get('opinion')?.trim();

    if (!nombre || !opinion) {
      return { statusCode: 400, headers, body: JSON.stringify({ error: 'Campos requeridos' }) };
    }

    console.log('Encuesta recibida:', { nombre, opinion });

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({ ok: true, message: `Gracias, ${nombre}.` })
    };
  } catch (e) {
    return { statusCode: 500, headers, body: JSON.stringify({ error: e.message }) };
  }
}