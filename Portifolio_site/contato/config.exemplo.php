<?php
/*
 * Modelo de configuração do envio do formulário de contato.
 *
 * Como usar:
 *   1. Copie este arquivo com o nome "contato-config.php" para FORA da pasta pública do site.
 *      Na Hostinger, a pasta pública é .../domains/ostenilneto.com.br/public_html,
 *      então o arquivo fica em .../domains/ostenilneto.com.br/contato-config.php
 *      (o enviar.php procura lá primeiro).
 *      Se preferir, ele também pode ficar aqui mesmo, como contato/config.php
 *      (protegido pelo .htaccess e ignorado pelo Git).
 *   2. Preencha a senha real. NUNCA faça commit da senha.
 *
 * Os dados de SMTP ficam no hPanel da Hostinger: Emails -> (sua conta) -> Configurar dispositivos.
 */

return [
    // Servidor de envio (SMTP) da Hostinger
    'smtp_host'    => 'smtp.hostinger.com',
    'smtp_porta'   => 465,                 // 465 = SSL; 587 = STARTTLS
    'smtp_usuario' => 'contato@ostenilneto.com.br',
    'smtp_senha'   => 'TROQUE_PELA_SENHA_DO_EMAIL',

    // Quem envia (precisa ser o e-mail do domínio, senão a mensagem cai no spam)
    'remetente_email' => 'contato@ostenilneto.com.br',
    'remetente_nome'  => 'Portfólio Ostenil Neto',

    // Para onde as mensagens vão
    'destinatario_email' => 'ostenilneto@hotmail.com',
    'destinatario_nome'  => 'Ostenil Neto',

    // Limite contra abuso: no máximo X mensagens por IP dentro da janela (em segundos)
    'limite_envios' => 3,
    'limite_janela' => 3600,
];
