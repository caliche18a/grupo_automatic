<?php

header('Content-Type: application/json');

// Leer JSON
$data = json_decode(file_get_contents("php://input"), true);

// Validar método
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode([
        "success" => false,
        "message" => "Método no permitido"
    ]);
    exit;
}

// Sanitizar
$name     = trim($data['name'] ?? '');
$empresa  = trim($data['empresa'] ?? '');
$email    = trim($data['email'] ?? '');
$telefono = trim($data['telefono'] ?? '');
$servicio = trim($data['servicio'] ?? '');
$mensaje  = trim($data['mensaje'] ?? '');

// Validaciones
if (
    empty($name) ||
    empty($empresa) ||
    empty($email) ||
    empty($telefono) ||
    empty($servicio) ||
    empty($mensaje)
){
    echo json_encode([
        "success" => false,
        "message" => "Todos los campos son obligatorios"
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        "success" => false,
        "message" => "Correo inválido"
    ]);
    exit;
}

// Enviar a n8n
$webhook = "https://grupoautomatic.com/webhook/agendar";

$payload = json_encode([
    "name" => $name,
    "empresa" => $empresa,
    "email" => $email,
    "telefono" => $telefono,
    "servicio" => $servicio,
    "mensaje" => $mensaje
]);

$ch = curl_init($webhook);

curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);
curl_setopt($ch, CURLOPT_HTTPHEADER, [
    'Content-Type: application/json'
]);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);

$response = curl_exec($ch);
curl_close($ch);

// Respuesta final
echo json_encode([
    "success" => true,
    "message" => "Solicitud enviada correctamente"
]);