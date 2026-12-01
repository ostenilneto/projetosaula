<?php
/*
 * Recebe o formulário de contato do portfólio, valida e envia por e-mail (PHPMailer + SMTP).
 * Sempre responde JSON: {"ok": true} ou {"ok": false, "erro": "mensagem para o visitante"}
 * O js/script.js envia com fetch e mostra a mensagem.
 */

declare(strict_types=1);

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception as PHPMailerException;

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

// Responde em JSON e encerra
function responder(int $status, array $dados): never
{
    http_response_code($status);
    echo json_encode($dados, JSON_UNESCAPED_UNICODE);
    exit;
}

// ---------- 1. Só aceita POST ----------
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    responder(405, ['ok' => false, 'erro' => 'Método não permitido.']);
}

// ---------- 2. O envio tem que vir do próprio site ----------
// O navegador manda o cabeçalho Origin no fetch; se vier de outro domínio, recusa.
$origem = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origem !== '') {
    $hostOrigem = parse_url($origem, PHP_URL_HOST);
    $hostSite = preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '');
    if ($hostOrigem === null || $hostOrigem === false || strcasecmp($hostOrigem, $hostSite) !== 0) {
        responder(403, ['ok' => false, 'erro' => 'Envio não permitido.']);
    }
}

// ---------- 3. Campo-armadilha contra robôs ----------
// O campo "site" fica invisível para pessoas. Se veio preenchido, é robô:
// responde "ok" para ele não insistir, mas não envia nada.
if (trim((string) ($_POST['site'] ?? '')) !== '') {
    responder(200, ['ok' => true]);
}

// ---------- 4. Validação dos dados (o navegador também valida, mas não dá para confiar só nele) ----------
$nome = trim((string) ($_POST['nome'] ?? ''));
$email = trim((string) ($_POST['email'] ?? ''));
$mensagem = trim((string) ($_POST['mensagem'] ?? ''));

// tira quebras de linha e caracteres de controle do nome (evita injeção de cabeçalhos no e-mail)
$nome = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $nome) ?? '';

if (mb_strlen($nome) < 3 || mb_strlen($nome) > 100) {
    responder(422, ['ok' => false, 'erro' => 'Informe seu nome (de 3 a 100 caracteres).']);
}
if (filter_var($email, FILTER_VALIDATE_EMAIL) === false || mb_strlen($email) > 150) {
    responder(422, ['ok' => false, 'erro' => 'Informe um e-mail válido.']);
}
if (mb_strlen($mensagem) < 10 || mb_strlen($mensagem) > 5000) {
    responder(422, ['ok' => false, 'erro' => 'A mensagem precisa ter de 10 a 5000 caracteres.']);
}

// ---------- 5. Configuração (com a senha do e-mail, fora do Git) ----------
// Procura primeiro FORA da pasta pública do site; depois aqui mesmo (config.php).
$arquivosConfig = [
    dirname(__DIR__, 2) . '/contato-config.php',
    __DIR__ . '/config.php',
];
$config = null;
foreach ($arquivosConfig as $arquivo) {
    if (is_file($arquivo)) {
        $config = require $arquivo;
        break;
    }
}
if (!is_array($config) || empty($config['smtp_senha']) || $config['smtp_senha'] === 'TROQUE_PELA_SENHA_DO_EMAIL') {
    error_log('[contato] configuração não encontrada ou sem senha (veja config.exemplo.php)');
    responder(500, ['ok' => false, 'erro' => 'O envio ainda não está configurado. Fale comigo pelo WhatsApp ou e-mail.']);
}

// ---------- 6. Limite de envios por IP (contra abuso) ----------
// Guarda os horários dos envios de cada IP num arquivo temporário (o IP vira um hash).
$pastaLimite = sys_get_temp_dir() . '/portfolio-contato';
if (!is_dir($pastaLimite)) {
    @mkdir($pastaLimite, 0700, true);
}
$ip = $_SERVER['REMOTE_ADDR'] ?? 'desconhecido';
$arquivoLimite = $pastaLimite . '/' . hash('sha256', $ip) . '.json';
$agora = time();
$janela = (int) ($config['limite_janela'] ?? 3600);
$maximo = (int) ($config['limite_envios'] ?? 3);

$envios = is_file($arquivoLimite) ? (json_decode((string) file_get_contents($arquivoLimite), true) ?: []) : [];
$envios = array_values(array_filter($envios, fn($quando) => is_int($quando) && $quando > $agora - $janela));
if (count($envios) >= $maximo) {
    responder(429, ['ok' => false, 'erro' => 'Você já enviou várias mensagens. Tente de novo mais tarde ou fale comigo pelo WhatsApp.']);
}

// ---------- 7. Envio com PHPMailer ----------
require __DIR__ . '/vendor/autoload.php';

date_default_timezone_set('America/Sao_Paulo');
$quando = date('d/m/Y \à\s H:i');

$mail = new PHPMailer(true); // true = erros viram exceções
try {
    $mail->isSMTP();
    $mail->Host = (string) $config['smtp_host'];
    $mail->Port = (int) $config['smtp_porta'];
    $mail->SMTPAuth = true;
    $mail->Username = (string) $config['smtp_usuario'];
    $mail->Password = (string) $config['smtp_senha'];
    $mail->SMTPSecure = ((int) $config['smtp_porta'] === 465) ? PHPMailer::ENCRYPTION_SMTPS : PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Timeout = 15;
    $mail->CharSet = PHPMailer::CHARSET_UTF8;

    // quem envia é o e-mail do domínio; o "Responder" vai para o visitante
    $mail->setFrom((string) $config['remetente_email'], (string) ($config['remetente_nome'] ?? ''));
    $mail->addAddress((string) $config['destinatario_email'], (string) ($config['destinatario_nome'] ?? ''));
    $mail->addReplyTo($email, $nome);

    $mail->Subject = 'Contato pelo portfólio: ' . $nome;

    // versão HTML (tudo escapado com htmlspecialchars) e versão em texto puro
    $h = fn(string $texto): string => htmlspecialchars($texto, ENT_QUOTES, 'UTF-8');
    $mail->isHTML(true);
    $mail->Body = '<h2 style="font-family:Arial,sans-serif;color:#0050aa">Nova mensagem pelo portfólio</h2>'
        . '<p style="font-family:Arial,sans-serif"><strong>Nome:</strong> ' . $h($nome) . '<br>'
        . '<strong>E-mail:</strong> <a href="mailto:' . $h($email) . '">' . $h($email) . '</a><br>'
        . '<strong>Enviada em:</strong> ' . $h($quando) . '</p>'
        . '<p style="font-family:Arial,sans-serif;white-space:pre-wrap;border-left:4px solid #0078ff;padding-left:12px">'
        . nl2br($h($mensagem)) . '</p>';
    $mail->AltBody = "Nova mensagem pelo portfólio\n\nNome: $nome\nE-mail: $email\nEnviada em: $quando\n\n$mensagem\n";

    $mail->send();
} catch (PHPMailerException $e) {
    // o detalhe técnico vai só para o log do servidor; o visitante recebe uma mensagem simples
    error_log('[contato] falha no envio: ' . $mail->ErrorInfo);
    responder(502, ['ok' => false, 'erro' => 'Não foi possível enviar agora. Fale comigo pelo WhatsApp ou e-mail.']);
}

// registra o envio para o limite por IP
$envios[] = $agora;
@file_put_contents($arquivoLimite, json_encode($envios), LOCK_EX);

responder(200, ['ok' => true]);
