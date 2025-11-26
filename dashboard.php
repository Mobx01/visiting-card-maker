<?php
session_start();

// Check if user is logged in
if (!isset($_SESSION['user_id'])) {
    header('Location: index.php');
    exit();
}

$username = $_SESSION['username'];
$user_name = $_SESSION['name'];
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Card Designer Dashboard</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="navbar">
        <div class="nav-content">
           <h2><span style="color:#30d930;"><?php echo htmlspecialchars($_SESSION['username']); ?></span>@card-os: </h2>

            <a href="logout.php" class="btn btn-secondary">Logout</a>
        </div>
    </div>

    <div class="container">
        <div class="card-form-box">
            <h1>/Create Your Visiting Card/</h1>

            <form id="card-details-form" enctype="multipart/form-data">
                <div class="form-row">
                    <div class="form-group">
                        <label for="card-name">/Name</label>
                        <input type="text" id="card-name" name="full_name" required>
                    </div>
                    <div class="form-group">
                        <label for="card-designation">/Designation</label>
                        <input type="text" id="card-designation" name="designation" required>
                    </div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="card-email">/Email-Address</label>
                        <input type="email" id="card-email" name="email" required>
                    </div>
                    <div class="form-group">
                        <label for="card-mobile">/Mobile-Number</label>
                        <input type="tel" id="card-mobile" name="mobile" required>
                    </div>
                </div>

                <div class="form-group">
                    <label for="card-organization">/Organization-Name</label>
                    <input type="text" id="card-organization" name="organization" required>
                </div>

                <div class="form-group">
                    <label for="card-logo">/Organization-Logo</label>
                    <input type="file" id="card-logo" name="logo" accept="image/*" required>
                    <div id="logo-preview"></div>
                </div>

                <h3>/Select-Format</h3>
                <div class="format-selection">
                    <div class="format-option" onclick="selectFormat(1)">
                        <input type="radio" name="format" value="1" id="format1" required>
                        <label for="format1">
                            <div class="format-preview format-1">
                                <div class="mini-logo">Logo</div>
                                <div class="mini-name">Amar Akbar Anthony</div>
                                <div class="mini-title">Manager, A2Tech</div>
                                <div class="mini-contact">email@domain.com +91-123-456-6788</div>
                            </div>
                            <span>Format-1</span>
                        </label>
                    </div>

                    <div class="format-option" onclick="selectFormat(2)">
                        <input type="radio" name="format" value="2" id="format2">
                        <label for="format2">
                            <div class="format-preview format-2">
                                <div class="mini-header">
                                    <span class="mini-logo">Logo</span>
                                </div>
                                <div class="mini-body">
                                    <div class="mini-name">Amar Akbar Anthony</div>
                                    <div class="mini-title">Manager, A2Tech</div>
                                </div>
                                <div class="mini-footer">email@domain.com +91-123-456-6788</div>
                            </div>
                            <span>Format-2</span>
                        </label>
                    </div>

                    <div class="format-option" onclick="selectFormat(3)">
                        <input type="radio" name="format" value="3" id="format3">
                        <label for="format3">
                            <div class="format-preview format-3">
                                <div class="mini-left">Logo</div>
                                <div class="mini-right">
                                    <div class="mini-name">Amar Akbar Anthony</div>
                                    <div class="mini-title">Manager, A2Tech</div>
                                    <div class="mini-contact">email@domain.com<br>+91-123-456-6788</div>
                                </div>
                            </div>
                            <span>Format-3</span>
                        </label>
                    </div>

                    <div class="format-option" onclick="selectFormat(4)">
                        <input type="radio" name="format" value="4" id="format4">
                        <label for="format4">
                            <div class="format-preview format-4">
                                <div class="mini-logo">Logo</div>
                                <div class="mini-name">Amar Akbar Anthony</div>
                                <div class="mini-title">Manager, A2Tech</div>
                                <div class="mini-footer">email@domain.com +91-123-456-6788</div>
                            </div>
                            <span>Format-4</span>
                        </label>
                    </div>
                </div>

                <button type="submit" class="btn btn-primary">/Create-Card</button>
            </form>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>
