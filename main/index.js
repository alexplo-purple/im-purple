const quotes = [
  "Be yourself; everyone else is already taken. — Oscar Wilde",
  "Life is what happens when you're busy making other plans. — John Lennon",
  "The only way to do great work is to love what you do. — Steve Jobs"
]

export default {
  async fetch(request) {
    const url = new URL(request.url)
    const pathname = url.pathname.replace(/\/+$/, '') || '/'

    if (request.method === 'GET') {
      if (pathname === '/' ) {
        return new Response(JSON.stringify({message: 'Welcome to Gargled Quotes API'}), {headers: {'Content-Type': 'application/json'}})
      }

      if (pathname === '/quote') {
        const q = quotes[Math.floor(Math.random() * quotes.length)]
        return new Response(JSON.stringify({quote: q}), {headers: {'Content-Type': 'application/json'}})
      }

      if (pathname === '/quotes') {
        return new Response(JSON.stringify({quotes}), {headers: {'Content-Type': 'application/json'}})
      }
    }

    if (request.method === 'POST' && pathname === '/quotes') {
      try {
        const data = await request.json()
        if (!data || !data.quote) throw new Error('missing quote in body')
        quotes.push(data.quote)
        return new Response(JSON.stringify({success: true}), {headers: {'Content-Type': 'application/json'}, status: 201})
      } catch (e) {
        return new Response(JSON.stringify({error: e.message}), {headers: {'Content-Type': 'application/json'}, status: 400})
      }
    }

    return new Response(JSON.stringify({error: 'Not found'}), {headers: {'Content-Type': 'application/json'}, status: 404})
  }
}
