import React from 'react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';

export default function TermosServicos() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navigation />
      
      <main className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <article className="prose prose-lg max-w-none dark:prose-invert">
            <header className="mb-12">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Termos e Serviços
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                <strong>Última atualização:</strong> {new Date().toLocaleDateString('pt-BR')}
              </p>
            </header>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                1. Aceitação dos Termos
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Ao utilizar os serviços da Dev Fazer através de nossa aplicação, você concorda em cumprir 
                estes Termos e Serviços. Se você não concordar com qualquer parte destes termos, 
                não deve utilizar nossos serviços.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                2. Descrição dos Serviços
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                A Dev Fazer oferece serviços de tecnologia e desenvolvimento de software, incluindo:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Desenvolvimento de aplicações web e mobile</li>
                <li>Consultoria em tecnologia e digitalização</li>
                <li>Integração de sistemas e APIs</li>
                <li>Suporte técnico e manutenção</li>
                <li>Cursos e treinamentos em tecnologia</li>
                <li>Serviços de WhatsApp Business API</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                3. Uso da Aplicação
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Ao utilizar nossa aplicação, você concorda em:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Fornecer informações verdadeiras e atualizadas</li>
                <li>Não utilizar a aplicação para fins ilegais</li>
                <li>Respeitar os direitos de propriedade intelectual</li>
                <li>Não interferir no funcionamento da aplicação</li>
                <li>Manter a confidencialidade de suas credenciais</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                4. Dados e Privacidade
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                O tratamento de seus dados pessoais é regido por nossa{' '}
                <a 
                  href="/politicas-privacidade" 
                  className="text-[#6b21a8] hover:underline"
                >
                  Política de Privacidade
                </a>
                . Ao utilizar nossos serviços, você consente com:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Coleta de dados necessários para prestação dos serviços</li>
                <li>Processamento de dados para comunicação e suporte</li>
                <li>Armazenamento seguro de informações</li>
                <li>Compartilhamento com terceiros apenas quando necessário</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                5. Propriedade Intelectual
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Todos os direitos de propriedade intelectual relacionados aos nossos serviços, 
                incluindo software, documentação e conteúdo, pertencem à Dev Fazer ou a seus licenciadores.
              </p>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Você não pode:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Copiar, modificar ou distribuir nosso software</li>
                <li>Fazer engenharia reversa de nossas aplicações</li>
                <li>Usar nossas marcas sem autorização</li>
                <li>Remover avisos de direitos autorais</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                6. Limitação de Responsabilidade
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                A Dev Fazer não será responsável por:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Danos diretos, indiretos ou consequenciais</li>
                <li>Perda de dados ou interrupções temporárias</li>
                <li>Ações de terceiros ou prestadores externos</li>
                <li>Decisões tomadas com base em informações fornecidas</li>
                <li>Problemas de conectividade ou infraestrutura</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                7. Pagamentos e Faturamento
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Os termos de pagamento são definidos em contrato específico para cada projeto:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Preços válidos conforme proposta comercial</li>
                <li>Pagamentos nos prazos acordados</li>
                <li>Juros e multas por atraso</li>
                <li>Suspensão de serviços por inadimplência</li>
                <li>Reembolsos conforme política específica</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                8. Confidencialidade
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Ambas as partes concordam em manter confidenciais:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Informações comerciais e estratégicas</li>
                <li>Dados técnicos e de desenvolvimento</li>
                <li>Informações de clientes e usuários</li>
                <li>Processos e metodologias proprietárias</li>
                <li>Qualquer informação marcada como confidencial</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                9. Rescisão
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Estes termos podem ser rescindidos:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Por acordo mútuo entre as partes</li>
                <li>Por violação destes termos</li>
                <li>Por inadimplência de pagamento</li>
                <li>Por solicitação com aviso prévio de 30 dias</li>
                <li>Imediatamente em caso de violação grave</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                10. Modificações
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                A Dev Fazer se reserva o direito de modificar estes termos a qualquer momento. 
                As alterações entrarão em vigor imediatamente após a publicação. 
                O uso continuado dos serviços após as modificações constitui aceitação dos novos termos.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                11. Lei Aplicável
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Estes termos são regidos pelas leis da República Federativa do Brasil. 
                Qualquer disputa será resolvida nos tribunais competentes da cidade de São Paulo, SP.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                12. Contato
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Para dúvidas sobre estes termos, entre em contato:
              </p>
              
              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  Dados de Contato
                </h3>
                <p className="text-gray-700 dark:text-gray-300 mb-2">
                  <strong>E-mail:</strong> contato@devfazer.com.br
                </p>
                <p className="text-gray-700 dark:text-gray-300 mb-2">
                  <strong>Telefone:</strong> (11) 99999-9999
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  <strong>Site:</strong> devfazer.com.br
                </p>
              </div>
            </section>

            <footer className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Estes Termos e Serviços são específicos para o uso de nossa aplicação e 
                complementam nossa Política de Privacidade.
              </p>
            </footer>
          </article>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
