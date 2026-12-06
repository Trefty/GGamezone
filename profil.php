<?php
session_start();
if (!isset($_SESSION['nume_de_utilizator'])) {
    echo 'Trebuie să vă autentificați mai întâi!';
    exit;
}
$dbh = new PDO('mysql:host=' . (getenv('DB_HOST') ?: 'localhost') . ';dbname=' . (getenv('USERS_DB_NAME') ?: 'users') . ';charset=utf8mb4', getenv('DB_USER') ?: 'ggamezone', getenv('DB_PASSWORD') ?: '', [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]);
$stmt = $dbh->prepare('SELECT * FROM utilizatori WHERE nume_de_utilizator= ?');
$stmt->execute([$_SESSION['nume_de_utilizator']]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);
?>
<!DOCTYPE html>
<html>
<head>
    <title>Pagina de profil</title>
</head>
<body>
    <h1>Bine ați venit, <?php echo htmlspecialchars($user['nume_de_utilizator']); ?>!</h1>
    <p>Email: <?php echo htmlspecialchars($user['email']); ?></p>
    <p>Joc preferat: <?php echo htmlspecialchars($user['joc_preferat']); ?></p>
</body>
</html>
