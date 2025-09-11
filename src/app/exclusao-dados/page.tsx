import React from 'react';
import Navigation from '../../components/Navigation';
import Footer from '../../components/Footer';

export default function ExclusaoDados() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <Navigation />
      
      <main className="pt-20 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <article className="prose prose-lg max-w-none dark:prose-invert">
            <header className="mb-12">
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Exclusão de Dados do Usuário
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300">
                <strong>Última atualização:</strong> {new Date().toLocaleDateString('pt-BR')}
              </p>
            </header>

            <section className="mb-8">
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-8">
                <h2 className="text-xl font-semibold text-blue-900 dark:text-blue-100 mb-3">
                  🗑️ Como Solicitar a Exclusão dos Seus Dados
                </h2>
                <p className="text-blue-800 dark:text-blue-200">
                  Você tem o direito de solicitar a exclusão dos seus dados pessoais a qualquer momento. 
                  Siga as instruções abaixo para fazer sua solicitação.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                1. Dados que Coletamos
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                A Dev Fazer pode ter coletado os seguintes tipos de dados pessoais:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li><strong>Dados de Contato:</strong> Nome, e-mail, telefone, empresa</li>
                <li><strong>Dados de Navegação:</strong> IP, user agent, páginas visitadas</li>
                <li><strong>Dados de Comunicação:</strong> Mensagens e comunicações</li>
                <li><strong>Dados de Serviços:</strong> Informações sobre projetos e contratos</li>
                <li><strong>Dados de Analytics:</strong> Comportamento no site e preferências</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                2. Como Solicitar a Exclusão
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Para solicitar a exclusão dos seus dados pessoais, você pode:
              </p>
              
              <div className="grid md:grid-cols-2 gap-6 mb-6">
                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    📧 Por E-mail
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-3">
                    Envie um e-mail para:
                  </p>
                  <p className="text-[#6b21a8] font-medium">
                    contato@devfazer.com.br
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Assunto: &quot;Solicitação de Exclusão de Dados&quot;
                  </p>
                </div>
                
                <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                    📞 Por Telefone
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 mb-3">
                    Ligue para:
                  </p>
                  <p className="text-[#6b21a8] font-medium">
                    (11) 99999-9999
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    Horário: Segunda a Sexta, 9h às 18h
                  </p>
                </div>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                3. Informações Necessárias na Solicitação
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Para processar sua solicitação, precisamos das seguintes informações:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Nome completo</li>
                <li>E-mail cadastrado em nossos sistemas</li>
                <li>Telefone (se cadastrado)</li>
                <li>Empresa (se aplicável)</li>
                <li>Descrição dos dados que deseja excluir</li>
                <li>Motivo da solicitação (opcional)</li>
              </ul>
              
              <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4">
                <p className="text-yellow-800 dark:text-yellow-200 text-sm">
                  <strong>Importante:</strong> Para sua segurança, podemos solicitar documentos 
                  de identificação para confirmar sua identidade antes de processar a exclusão.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                4. Prazo para Processamento
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Após receber sua solicitação, seguimos os seguintes prazos:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li><strong>Confirmação de recebimento:</strong> Até 2 dias úteis</li>
                <li><strong>Verificação de identidade:</strong> Até 5 dias úteis</li>
                <li><strong>Processamento da exclusão:</strong> Até 15 dias úteis</li>
                <li><strong>Confirmação final:</strong> Até 20 dias úteis</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                5. O que Será Excluído
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Quando solicitada, excluiremos:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Dados pessoais de identificação</li>
                <li>Histórico de comunicações</li>
                <li>Dados de navegação e analytics</li>
                <li>Informações de contato</li>
                <li>Dados de formulários preenchidos</li>
                <li>Arquivos e documentos pessoais</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                6. Dados que Podem Ser Mantidos
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Alguns dados podem ser mantidos por motivos legais ou contratuais:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Registros de transações financeiras (5 anos)</li>
                <li>Dados necessários para cumprimento legal</li>
                <li>Informações anonimizadas para estatísticas</li>
                <li>Backups de segurança (até 30 dias)</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                7. Confirmação da Exclusão
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Após processar sua solicitação, enviaremos:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>E-mail de confirmação da exclusão</li>
                <li>Lista dos dados que foram excluídos</li>
                <li>Informações sobre dados mantidos (se houver)</li>
                <li>Número de protocolo para referência</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                8. Recuperação de Dados
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                <strong>Importante:</strong> Após a exclusão, os dados não podem ser recuperados. 
                Certifique-se de que realmente deseja excluir suas informações antes de fazer a solicitação.
              </p>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Se você mudar de ideia após a solicitação, mas antes do processamento, 
                entre em contato conosco imediatamente para cancelar a solicitação.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                9. Direitos Adicionais
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Além da exclusão, você também tem direito a:
              </p>
              <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 mb-4">
                <li>Acessar seus dados pessoais</li>
                <li>Corrigir dados incorretos</li>
                <li>Portabilidade de dados</li>
                <li>Oposição ao tratamento</li>
                <li>Limitação do tratamento</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                10. Contato e Suporte
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Para dúvidas sobre exclusão de dados ou exercer outros direitos:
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
                <p className="text-gray-700 dark:text-gray-300 mb-2">
                  <strong>Horário de Atendimento:</strong> Segunda a Sexta, 9h às 18h
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  <strong>Site:</strong> devfazer.com.br
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                11. Autoridade de Proteção de Dados
              </h2>
              <p className="text-gray-700 dark:text-gray-300 mb-4">
                Se você não estiver satisfeito com nossa resposta ou processo de exclusão, 
                pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD):
              </p>
              <p className="text-gray-700 dark:text-gray-300">
                <strong>ANPD:</strong> www.gov.br/anpd
              </p>
            </section>

            <footer className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Esta página foi criada em conformidade com a Lei Geral de Proteção de Dados (LGPD) 
                e as políticas da Meta para aplicações que acessam dados de usuários.
              </p>
            </footer>
          </article>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
