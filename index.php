<?php include 'db.php'; ?>
<!DOCTYPE html>
<html>
<head>
    <title>Student CRUD System</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

<div class="container">
    <h2>Student Form</h2>

    <!-- Insert Form -->
    <form action="insert.php" method="POST">
        <label>Name</label>
        <input type="text" name="name" required>

        <label>Email</label>
        <input type="text" name="email" required>

        <label>Age</label>
        <input type="number" name="age" required>

        <input type="submit" value="Insert">
    </form>

    <!-- Search Form -->
    <div class="search-box">
        <form method="GET">
            <input type="text" name="search" placeholder="Search by name">
            <input type="submit" value="Search">
        </form>
    </div>

    <!-- Display Records -->
    <?php
    $search = "";
    if (isset($_GET['search'])) {
        $search = $_GET['search'];
        $sql = "SELECT * FROM students WHERE name LIKE '%$search%'";
    } else {
        $sql = "SELECT * FROM students";
    }

    $result = $conn->query($sql);

    if ($result->num_rows > 0) {
        echo "<table>";
        echo "<tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Age</th>
                <th>Actions</th>
              </tr>";

        while ($row = $result->fetch_assoc()) {
            echo "<tr>
                    <td>".$row['id']."</td>
                    <td>".$row['name']."</td>
                    <td>".$row['email']."</td>
                    <td>".$row['age']."</td>
                    <td>
                        <a href='update.php?id=".$row['id']."'>Edit</a> |
                        <a href='delete.php?id=".$row['id']."' onclick=\"return confirm('Delete this record?')\">Delete</a>
                    </td>
                  </tr>";
        }

        echo "</table>";
    } else {
        echo "<p class='error'>No records found</p>";
    }
    ?>
</div>

</body>
</html>