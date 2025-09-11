import React from 'react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';

export default function PoliticasPrivacidade() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navigation />
      
      <main className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <article className="prose prose-lg max-w-none dark:prose-invert">
            <header className="mb-12">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Política de Privacidade
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                <strong>Última atualização:</strong> {new Date().toLocaleDateString('pt-BR')}
              </p>
            </header>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                1. Informações Gerais
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                A Dev Fazer (&quot;nós&quot;, &quot;nossa&quot; ou &quot;empresa&quot;) respeita sua privacidade e está comprometida 
                em proteger seus dados pessoais. Esta Política de Privacidade descreve como coletamos, 
                usamos, armazenamos e protegemos suas informações quando você utiliza nosso site 
                <strong> devfazer.com.br</strong> e nossos serviços.
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                <strong>Responsável pelo tratamento dos dados:</strong><br />
                Dev Fazer<br />
                E-mail: contato@devfazer.com.br<br />
                Telefone: (11) 99999-9999
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                2. Dados Coletados
              </h2>
              
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                2.1 Dados Fornecidos Voluntariamente
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Coletamos informações que você nos fornece diretamente quando:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Preenche formulários de contato ou solicitação de orçamento</li>
                <li>Solicita consultoria gratuita</li>
                <li>Entra em contato conosco por e-mail ou telefone</li>
                <li>Participa de nossos cursos ou eventos</li>
              </ul>
              
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                <strong>Tipos de dados coletados:</strong>
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Nome completo</li>
                <li>Endereço de e-mail</li>
                <li>Número de telefone</li>
                <li>Nome da empresa</li>
                <li>Mensagens e comunicações</li>
                <li>Serviços de interesse</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                2.2 Dados Coletados Automaticamente
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Quando você visita nosso site, coletamos automaticamente:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Endereço IP</li>
                <li>Informações do navegador (User Agent)</li>
                <li>Páginas visitadas e tempo de permanência</li>
                <li>Origem do tráfego (referer)</li>
                <li>Data e hora do acesso</li>
                <li>Informações de dispositivo e sistema operacional</li>
                <li>Idioma preferido</li>
                <li>Resolução de tela</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                3. Finalidades do Tratamento
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Utilizamos seus dados pessoais para as seguintes finalidades:
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                3.1 Prestação de Serviços
              </h3>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Responder às suas solicitações e consultas</li>
                <li>Fornecer consultoria e orçamentos</li>
                <li>Desenvolver soluções tecnológicas sob medida</li>
                <li>Prestar suporte técnico</li>
                <li>Enviar informações sobre nossos serviços</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                3.2 Comunicação e Marketing
              </h3>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Enviar e-mails de boas-vindas e confirmação</li>
                <li>Comunicar sobre novos serviços e produtos</li>
                <li>Enviar newsletters e conteúdo relevante</li>
                <li>Realizar pesquisas de satisfação</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                3.3 Melhoria dos Serviços
              </h3>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Analisar o uso do site e comportamento dos usuários</li>
                <li>Identificar tendências e padrões de acesso</li>
                <li>Otimizar a experiência do usuário</li>
                <li>Desenvolver novos recursos e funcionalidades</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                3.4 Cumprimento Legal
              </h3>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Cumprir obrigações legais e regulamentares</li>
                <li>Responder a solicitações de autoridades competentes</li>
                <li>Proteger nossos direitos e interesses legítimos</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                4. Base Legal para o Tratamento
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                O tratamento de seus dados pessoais é baseado nas seguintes bases legais:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li><strong>Consentimento:</strong> Para envio de comunicações de marketing e cookies não essenciais</li>
                <li><strong>Execução de contrato:</strong> Para prestação de serviços solicitados</li>
                <li><strong>Interesse legítimo:</strong> Para melhoria dos serviços e análise de uso do site</li>
                <li><strong>Cumprimento de obrigação legal:</strong> Para atender exigências legais</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                5. Compartilhamento de Dados
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Não vendemos, alugamos ou compartilhamos seus dados pessoais com terceiros, exceto nas seguintes situações:
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                5.1 Prestadores de Serviços
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Compartilhamos dados com prestadores de serviços que nos auxiliam na operação do site e prestação de serviços:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li><strong>Amazon Web Services (AWS):</strong> Para envio de e-mails e hospedagem</li>
                <li><strong>Google Analytics:</strong> Para análise de tráfego e comportamento do usuário</li>
                <li><strong>Vercel:</strong> Para hospedagem e infraestrutura do site</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                5.2 Obrigações Legais
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Podemos divulgar seus dados quando exigido por lei ou para:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Cumprir ordem judicial ou solicitação de autoridade competente</li>
                <li>Proteger nossos direitos, propriedade ou segurança</li>
                <li>Proteger os direitos e segurança de nossos usuários</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                6. Cookies e Tecnologias Similares
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Utilizamos cookies e tecnologias similares para melhorar sua experiência em nosso site:
              </p>
              
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                6.1 Tipos de Cookies
              </h3>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li><strong>Cookies Essenciais:</strong> Necessários para o funcionamento básico do site</li>
                <li><strong>Cookies de Análise:</strong> Google Analytics para entender como você usa o site</li>
                <li><strong>Cookies de Preferências:</strong> Para lembrar suas configurações de idioma e tema</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                6.2 Gerenciamento de Cookies
              </h3>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Você pode controlar e gerenciar cookies através das configurações do seu navegador. 
                Note que desabilitar cookies pode afetar a funcionalidade do site.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                7. Segurança dos Dados
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Implementamos medidas técnicas e organizacionais adequadas para proteger seus dados pessoais:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Criptografia SSL/TLS para transmissão de dados</li>
                <li>Acesso restrito aos dados pessoais</li>
                <li>Monitoramento regular de segurança</li>
                <li>Backup seguro dos dados</li>
                <li>Treinamento da equipe em proteção de dados</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                8. Retenção de Dados
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Mantemos seus dados pessoais pelo tempo necessário para cumprir as finalidades descritas nesta política:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li><strong>Dados de contato:</strong> Até 3 anos após o último contato</li>
                <li><strong>Dados de clientes:</strong> Durante a prestação do serviço + 5 anos</li>
                <li><strong>Dados de marketing:</strong> Até retirada do consentimento</li>
                <li><strong>Dados de analytics:</strong> Até 26 meses (Google Analytics)</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                9. Seus Direitos
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Conforme a Lei Geral de Proteção de Dados (LGPD), você tem os seguintes direitos:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li><strong>Confirmação e acesso:</strong> Saber se tratamos seus dados e acessá-los</li>
                <li><strong>Correção:</strong> Corrigir dados incompletos, inexatos ou desatualizados</li>
                <li><strong>Anonimização, bloqueio ou eliminação:</strong> Solicitar a eliminação de dados desnecessários</li>
                <li><strong>Portabilidade:</strong> Solicitar a portabilidade dos dados</li>
                <li><strong>Eliminação:</strong> Solicitar a eliminação dos dados tratados com consentimento</li>
                <li><strong>Informações:</strong> Obter informações sobre o compartilhamento de dados</li>
                <li><strong>Revogação:</strong> Revogar o consentimento a qualquer momento</li>
              </ul>
              
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Para exercer seus direitos, entre em contato conosco através do e-mail: 
                <strong> contato@devfazer.com.br</strong>
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                10. Transferência Internacional
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Alguns de nossos prestadores de serviços podem estar localizados fora do Brasil. 
                Quando transferimos dados para outros países, garantimos que:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>O país de destino ofereça nível adequado de proteção de dados</li>
                <li>Exista garantias adequadas de proteção (cláusulas contratuais padrão)</li>
                <li>O titular tenha dado consentimento específico</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                11. Menores de Idade
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Nossos serviços não são direcionados a menores de 18 anos. Não coletamos 
                intencionalmente dados pessoais de menores. Se tomarmos conhecimento de que 
                coletamos dados de um menor, tomaremos medidas para excluir essas informações.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                12. Alterações nesta Política
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Esta Política de Privacidade pode ser atualizada periodicamente. 
                Notificaremos sobre mudanças significativas através de:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>E-mail para usuários cadastrados</li>
                <li>Aviso destacado em nosso site</li>
                <li>Atualização da data de &quot;última modificação&quot;</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                13. Contato e Dúvidas
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Se você tiver dúvidas sobre esta Política de Privacidade ou sobre o tratamento 
                de seus dados pessoais, entre em contato conosco:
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

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                14. Autoridade de Proteção de Dados
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Você tem o direito de apresentar reclamação à Autoridade Nacional de Proteção 
                de Dados (ANPD) caso considere que o tratamento de seus dados pessoais viola 
                a legislação aplicável.
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                <strong>ANPD:</strong> www.gov.br/anpd
              </p>
            </section>

            <footer className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Esta Política de Privacidade foi elaborada em conformidade com a Lei Geral de 
                Proteção de Dados (Lei nº 13.709/2018) e demais legislações aplicáveis.
              </p>
            </footer>
          </article>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
