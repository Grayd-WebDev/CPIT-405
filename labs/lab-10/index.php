<?php
// Name: Akhmed-Khan Makhmudov
// Student ID: YOUR_STUDENT_ID

function power($base, $exponent) {
    if ($exponent == 0) {
        return 1;
    }

    if ($exponent < 0) {
        return 1 / power($base, -$exponent);
    }

    $result = 1;
    for ($i = 0; $i < $exponent; $i++) {
        $result *= $base;
    }
    return $result;
}

class Person {
    private $name;

    public function __construct($name) {
        $this->name = (string)$name;
    }

    public function speak() {
        echo "Hello, my name is " . $this->name . ".<br>\n";
    }

    public function getName() {
        return $this->name;
    }
}

class Professor extends Person {
    private $salary;

    public function __construct($name, $salary) {
        parent::__construct($name);
        $this->salary = (float)$salary;
    }

    public function Teach() {
        echo "Professor " . $this->getName() . " is teaching CPIT-405 (Salary: " . $this->salary . ").<br>\n";
    }
}

echo "<h3>Task 1: Power Function</h3>\n";
echo "power(2, 5) = " . power(2, 5) . "<br>\n";
echo "power(3, 4) = " . power(3, 4) . "<br>\n";
echo "power(5, 0) = " . power(5, 0) . "<br>\n";
echo "power(2, -2) = " . power(2, -2) . "<br>\n";

echo "<h3>Task 2: Person and Professor Classes</h3>\n";
$person = new Person("Ali");
echo "Name: " . $person->getName() . "<br>\n";
$person->speak();

$prof = new Professor("Dr. Ahmad", 15000.50);
echo "Name: " . $prof->getName() . "<br>\n";
$prof->speak();
$prof->Teach();

echo "<h3>Task 3: Show Databases</h3>\n";
$servername = "localhost";
$username = "root";
$password = "";

try {
    $conn = new mysqli($servername, $username, $password);

    $result = $conn->query("SHOW DATABASES;");
    if ($result) {
        echo "<ul>\n";
        while ($row = $result->fetch_assoc()) {
            echo "<li>" . htmlspecialchars($row["Database"]) . "</li>\n";
        }
        echo "</ul>\n";
    }

    $conn->close();
} catch (mysqli_sql_exception $e) {
    echo "Connection failed: " . htmlspecialchars($e->getMessage()) . "<br>\n";
}
?>
