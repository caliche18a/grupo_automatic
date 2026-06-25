<?php

header('Content-Type: application/json');

/*
|--------------------------------------------------------------------------
| Leer JSON de entrada
|--------------------------------------------------------------------------
*/
$data = json_decode(file_get_contents("php://input"), true);

if (!$data || !is_array($data)) {
    echo json_encode([
        "success" => false,
        "message" => "Datos inválidos"
    ]);
    exit;
}

/*
|--------------------------------------------------------------------------
| Función de sanitización
|--------------------------------------------------------------------------
*/
function limpiar($valor) {
    return trim(strip_tags($valor));
}

/*
|--------------------------------------------------------------------------
| Sanitizar campos (sin romper flujo actual)
|--------------------------------------------------------------------------
*/
$nombre   = limpiar($data['nombre']   ?? '');
$email    = limpiar($data['email']    ?? '');
$telefono = limpiar($data['telefono'] ?? '');
$empresa  = limpiar($data['empresa']  ?? '');
$mensaje  = limpiar($data['mensaje']  ?? '');
$servicio = limpiar($data['servicio'] ?? '');

/*
|--------------------------------------------------------------------------
| Validaciones mínimas seguras
|--------------------------------------------------------------------------
*/

/* Nombre */
if ($nombre !== '' && strlen($nombre) < 3) {
    echo json_encode([
        "success" => false,
        "message" => "Nombre inválido"
    ]);
    exit;
}

/* Email */
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode([
        "success" => false,
        "message" => "Correo inválido"
    ]);
    exit;
}

/* Teléfono */
if ($telefono !== '' && !preg_match('/^[0-9+\-\s()]{7,20}$/', $telefono)) {
    echo json_encode([
        "success" => false,
        "message" => "Teléfono inválido"
    ]);
    exit;
}

/* Mensaje */
if ($mensaje !== '' && strlen($mensaje) < 5) {
    echo json_encode([
        "success" => false,
        "message" => "Mensaje muy corto"
    ]);
    exit;
}

/*
|--------------------------------------------------------------------------
| Reemplazar datos originales por sanitizados
|--------------------------------------------------------------------------
*/
$data['nombre']   = $nombre;
$data['email']    = $email;
$data['telefono'] = $telefono;
$data['empresa']  = $empresa;
$data['mensaje']  = $mensaje;
$data['servicio'] = $servicio;

/*
|--------------------------------------------------------------------------
| Webhook N8N (se mantiene igual)
|--------------------------------------------------------------------------
*/
$webhook = "https://sistema.grupoautomatic.com/webhook/contacto";

$payload = json_encode($data, JSON_UNESCAPED_UNICODE);

/*
|--------------------------------------------------------------------------
| Enviar a N8N
|--------------------------------------------------------------------------
*/
$ch = curl_init($webhook);

curl_setopt($ch, CURLOPT_POST, true);
curl_setopt($ch, CURLOPT_POSTFIELDS, $payload);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Content-Type: application/json']);
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_TIMEOUT, 20);

$response = curl_exec($ch);

/*
|--------------------------------------------------------------------------
| Error CURL
|--------------------------------------------------------------------------
*/
if (curl_errno($ch)) {
    curl_close($ch);

    echo json_encode([
        "success" => false,
        "message" => "Error conexión"
    ]);
    exit;
}

curl_close($ch);

/*
|--------------------------------------------------------------------------
| Respuesta final
|--------------------------------------------------------------------------
*/
echo json_encode([
    "success" => true,
    "message" => "Formulario enviado correctamente"
]);
?>