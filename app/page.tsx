export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      <header className="bg-slate-800 text-white py-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Plataforma de Cursos Tzolkin</h1>
        <p className="text-xl">Aprenda programação do zero ao avançado</p>
      </header>

      <main className="max-w-4xl mx-auto mt-12 p-4">
        <div className="bg-white rounded-lg shadow-md p-8 text-center max-w-md mx-auto">
          <h2 className="text-2xl font-bold mb-2">Acesso Vitalício</h2>
          <p className="text-gray-600 mb-6">Garanta acesso a todos os nossos cursos e mentorias.</p>
          
          <div className="text-4xl text-green-600 font-bold mb-8">
            R$ 97,00
          </div>
          
          {/* Botão original */}
          <button 
            className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-8 rounded transition-colors w-full"
          >
            Comprar Acesso (Em breve com Stripe)
          </button>

          {/* O aluno vai adicionar a lógica do Stripe aqui na aula! */}
          <div id="stripe-container" className="mt-6">
            
          </div>
        </div>
      </main>
    </div>
  );
}
