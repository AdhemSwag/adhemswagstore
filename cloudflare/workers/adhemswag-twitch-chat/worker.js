--fa089b22c31f35d9a35973cef137b521edb3e9f467746febe14fac130dc5
Content-Disposition: form-data; name="worker.js"; filename="worker.js"
Content-Type: application/javascript+module

/**
 * Welcome to Cloudflare Workers! This is your first worker.
 *
 * - Run "npm run dev" in your terminal to start a development server
 * - Open a browser tab at http://localhost:8787/ to see your worker in action
 * - Run "npm run deploy" to publish your worker
 *
 * Learn more at https://developers.cloudflare.com/workers/
 */

export default {
  async fetch(request, env, ctx) {
    // You can view your logs in the Observability dashboard
    console.info({ message: 'Hello World Worker received a request!' }); 
    return new Response('Hello World!');
  }
};
--fa089b22c31f35d9a35973cef137b521edb3e9f467746febe14fac130dc5--