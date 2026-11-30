// vytalacademico.com.br: mostra a página do Acadêmico na raiz sem trocar o endereço.
export const config = { matcher: '/' };

export default function middleware(request) {
  const url = new URL(request.url);
  if (url.hostname === 'vytalacademico.com.br' || url.hostname === 'www.vytalacademico.com.br') {
    return new Response(null, {
      headers: { 'x-middleware-rewrite': new URL('/academico/', url).toString() },
    });
  }
  // greenlightbloom.com: mostra o site americano da GreenLight na raiz sem trocar o endereço.
  if (url.hostname === 'greenlightbloom.com' || url.hostname === 'www.greenlightbloom.com') {
    return new Response(null, {
      headers: { 'x-middleware-rewrite': new URL('/greenlight/', url).toString() },
    });
  }
}
