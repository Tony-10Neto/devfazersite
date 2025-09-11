import React from 'react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';

export default function TermosUso() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navigation />
      
      <main className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <article className="prose prose-lg max-w-none dark:prose-invert">
            <header className="mb-12">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Termos de Uso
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
                Ao acessar e utilizar o site <strong>devfazer.com.br</strong> e os serviços da Dev Fazer, 
                você concorda em cumprir e estar vinculado aos seguintes termos e condições de uso. 
                Se você não concordar com qualquer parte destes termos, não deve utilizar nosso site ou serviços.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                2. Descrição dos Serviços
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                A Dev Fazer oferece os seguintes serviços:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Desenvolvimento de software sob medida</li>
                <li>Consultoria tecnológica</li>
                <li>Digitalização de processos empresariais</li>
                <li>Soluções com inteligência artificial</li>
                <li>Suporte técnico e manutenção</li>
                <li>Cursos e treinamentos em tecnologia</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                3. Uso Aceitável
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Você concorda em usar nosso site e serviços apenas para fins legais e de acordo com estes termos. 
                É proibido:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Usar o site para qualquer finalidade ilegal ou não autorizada</li>
                <li>Interferir ou interromper o funcionamento do site</li>
                <li>Tentar obter acesso não autorizado a qualquer parte do site</li>
                <li>Usar o site para transmitir vírus, malware ou código malicioso</li>
                <li>Fazer engenharia reversa ou descompilar qualquer software</li>
                <li>Usar o site para spam ou comunicações não solicitadas</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                4. Propriedade Intelectual
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Todo o conteúdo do site, incluindo textos, gráficos, logotipos, imagens, 
                software e outros materiais, é propriedade da Dev Fazer ou de seus licenciadores 
                e está protegido por leis de direitos autorais e outras leis de propriedade intelectual.
              </p>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Você não pode reproduzir, distribuir, modificar ou criar obras derivadas 
                do conteúdo sem autorização prévia por escrito da Dev Fazer.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                5. Prestação de Serviços
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Os serviços da Dev Fazer são prestados conforme especificado em contratos 
                individuais ou propostas comerciais. A empresa se reserva o direito de:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Modificar ou descontinuar serviços com aviso prévio</li>
                <li>Recusar prestação de serviços que violem estes termos</li>
                <li>Definir condições específicas para cada projeto</li>
                <li>Alterar preços e condições comerciais</li>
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
                <li>Danos diretos, indiretos, incidentais ou consequenciais</li>
                <li>Perda de dados, lucros ou oportunidades de negócio</li>
                <li>Interrupções temporárias do serviço</li>
                <li>Ações de terceiros ou prestadores de serviços externos</li>
                <li>Decisões tomadas com base em informações do site</li>
              </ul>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Nossa responsabilidade total não excederá o valor pago pelos serviços 
                nos 12 meses anteriores ao evento que deu origem à reivindicação.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                7. Privacidade e Proteção de Dados
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                O tratamento de dados pessoais é regido por nossa{' '}
                <a 
                  href="/politicas-privacidade" 
                  className="text-[#6b21a8] hover:underline"
                >
                  Política de Privacidade
                </a>
                , que faz parte integrante destes termos.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                8. Pagamentos e Faturamento
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Os termos de pagamento serão definidos em contrato específico para cada projeto. 
                Em geral:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Os preços são válidos conforme proposta comercial</li>
                <li>Pagamentos devem ser efetuados nos prazos acordados</li>
                <li>Juros e multas podem ser aplicados em caso de atraso</li>
                <li>Serviços podem ser suspensos por inadimplência</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                9. Confidencialidade
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Ambas as partes concordam em manter confidenciais todas as informações 
                compartilhadas durante a prestação dos serviços, incluindo:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Dados comerciais e estratégicos</li>
                <li>Informações técnicas e de desenvolvimento</li>
                <li>Dados de clientes e usuários finais</li>
                <li>Processos e metodologias proprietárias</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                10. Rescisão
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Estes termos permanecem em vigor até serem rescindidos por qualquer uma das partes. 
                A rescisão pode ocorrer:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Por acordo mútuo entre as partes</li>
                <li>Por violação destes termos</li>
                <li>Por inadimplência de pagamento</li>
                <li>Por solicitação de qualquer uma das partes com aviso prévio</li>
              </ul>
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
                12. Alterações nos Termos
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                A Dev Fazer se reserva o direito de modificar estes termos a qualquer momento. 
                As alterações entrarão em vigor imediatamente após a publicação no site. 
                O uso continuado do site após as alterações constitui aceitação dos novos termos.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                13. Contato
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Para dúvidas sobre estes termos, entre em contato conosco:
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
                Estes Termos de Uso foram elaborados em conformidade com a legislação brasileira 
                e as melhores práticas do setor de tecnologia.
              </p>
            </footer>
          </article>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
